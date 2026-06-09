import { Request, Response } from 'express';
import mongoose from 'mongoose';
import path from 'path';

// Helper to dynamically load a Mongoose model based on its path (e.g., "academic/Holiday" or "system/CustomField")
const loadModel = async (modelPath: string) => {
  try {
    let finalModelPath = modelPath;
    if (modelPath.startsWith('core/')) {
      finalModelPath = modelPath.replace('core/', '');
    }
    const module = await import(path.join(__dirname, '..', 'models', finalModelPath));
    
    // Attempt to extract the model from default export or named exports
    let Model;
    if (module.default && module.default.prototype instanceof mongoose.Model) {
      Model = module.default;
    } else {
      // Find the first exported Mongoose Model
      const key = Object.keys(module).find(k => module[k]?.prototype instanceof mongoose.Model);
      if (key) Model = module[key];
    }
    
    if (!Model) {
      // If it's already registered in Mongoose, fallback to that
      const modelName = modelPath.split('/').pop();
      if (modelName) {
         Model = mongoose.models[modelName] || mongoose.model(modelName);
      }
    }
    
    // Disable strict mode so frontend can send arbitrary column mapping
    if (Model && Model.schema) {
      Model.schema.set('strict', false);
    }
    
    return Model;
  } catch (error) {
    console.error(`Failed to load model from path: ${modelPath}`, error);
    return null;
  }
};

const getPopulatePaths = (Model: any) => {
  if (!Model || !Model.schema) return [];
  const paths: string[] = [];
  Model.schema.eachPath((pathname: string, schemaType: any) => {
    if (schemaType.options && schemaType.options.ref) {
      if (pathname !== 'tenantId' && pathname !== 'branchId') {
        paths.push(pathname);
      }
    } else if (schemaType.caster && schemaType.caster.options && schemaType.caster.options.ref) {
      if (pathname !== 'tenantId' && pathname !== 'branchId') {
        paths.push(pathname);
      }
    }
  });
  return paths;
};

const resolveForeignKeys = async (Model: any, payload: any) => {
  if (!Model || !Model.schema) return payload;
  const processed = { ...payload };
  
  for (const path of Object.keys(Model.schema.paths)) {
    const schemaType = Model.schema.paths[path];
    const ref = schemaType.options?.ref || (schemaType.caster && schemaType.caster.options?.ref);
    
    const possibleKeys = [path, path.replace(/Id$/, '')]; 
    let payloadKey = null;
    let payloadValue = null;
    
    for (const key of possibleKeys) {
      if (processed[key] !== undefined) {
        payloadKey = key;
        payloadValue = processed[key];
        break;
      }
    }
    
    // Handle empty strings for ObjectIds to prevent CastError
    if (ref && payloadValue === '') {
       processed[path] = null;
       if (payloadKey !== null && payloadKey !== path) delete processed[payloadKey];
       continue;
    }
    
    if (ref && payloadValue && typeof payloadValue === 'string' && !mongoose.Types.ObjectId.isValid(payloadValue)) {
      const RefModel = mongoose.models[ref];
      if (RefModel) {
         const doc = await RefModel.findOne({
           $or: [
             { name: payloadValue },
             { code: payloadValue },
             { title: payloadValue },
             { firstName: payloadValue }
           ]
         }).lean();
         
         if (doc) {
           processed[path] = (doc as any)._id;
           if (payloadKey !== null && payloadKey !== path) delete processed[payloadKey];
         } else {
           const dummy = new RefModel({ name: payloadValue, code: payloadValue, tenantId: processed.tenantId || new mongoose.Types.ObjectId() });
           await dummy.save({ validateBeforeSave: false });
           processed[path] = dummy._id;
           if (payloadKey !== null && payloadKey !== path) delete processed[payloadKey];
         }
      }
    } else if (ref && payloadValue && mongoose.Types.ObjectId.isValid(payloadValue) && payloadKey !== null && payloadKey !== path) {
       processed[path] = payloadValue;
       delete processed[payloadKey];
    }
  }
  return processed;
};

export const index = async (req: Request, res: Response) => {
  try {
    const modelPath = `${req.params.folder}/${req.params.model}`;
    const Model = await loadModel(modelPath);
    if (!Model) return res.status(404).json({ message: 'Model not found' });

    const tenantId = (req as any).tenant?._id;
    const query = tenantId ? { tenantId } : {};
    
    const populatePaths = getPopulatePaths(Model);
    let queryObj = Model.find(query);
    populatePaths.forEach(p => { queryObj = queryObj.populate(p); });
    
    const records = await queryObj.lean();
    return res.status(200).json(records);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const show = async (req: Request, res: Response) => {
  try {
    const modelPath = `${req.params.folder}/${req.params.model}`;
    const Model = await loadModel(modelPath);
    if (!Model) return res.status(404).json({ message: 'Model not found' });

    const populatePaths = getPopulatePaths(Model);
    let queryObj = Model.findById(req.params.id);
    populatePaths.forEach(p => { queryObj = queryObj.populate(p); });
    
    const record = await queryObj.lean();
    if (!record) return res.status(404).json({ message: 'Record not found' });
    
    return res.status(200).json(record);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const store = async (req: Request, res: Response) => {
  try {
    const modelPath = `${req.params.folder}/${req.params.model}`;
    const Model = await loadModel(modelPath);
    if (!Model) return res.status(404).json({ message: 'Model not found' });

    const tenantId = (req as any).tenant?._id || new mongoose.Types.ObjectId();
    // Use branchId from request header if present, else fall back to a new ObjectId
    const rawBranchId = req.headers['x-branch-id'] as string;
    const branchId = (rawBranchId && mongoose.Types.ObjectId.isValid(rawBranchId))
      ? new mongoose.Types.ObjectId(rawBranchId)
      : new mongoose.Types.ObjectId();
    
    const payload = await resolveForeignKeys(Model, { 
      branchId, 
      ...req.body, 
      tenantId 
    });

    const newRecord = new Model(payload);
    await newRecord.save({ validateBeforeSave: false });
    
    return res.status(201).json(newRecord);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const modelPath = `${req.params.folder}/${req.params.model}`;
    const Model = await loadModel(modelPath);
    if (!Model) return res.status(404).json({ message: 'Model not found' });

    const payload = await resolveForeignKeys(Model, req.body);
    const updatedRecord = await Model.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: false });
    if (!updatedRecord) return res.status(404).json({ message: 'Record not found' });

    return res.status(200).json(updatedRecord);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const destroy = async (req: Request, res: Response) => {
  try {
    const modelPath = `${req.params.folder}/${req.params.model}`;
    const Model = await loadModel(modelPath);
    if (!Model) return res.status(404).json({ message: 'Model not found' });

    const deletedRecord = await Model.findByIdAndDelete(req.params.id);
    if (!deletedRecord) return res.status(404).json({ message: 'Record not found' });

    return res.status(200).json({ message: 'Deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const toggleStatus = async (req: Request, res: Response) => {
  try {
    const modelPath = `${req.params.folder}/${req.params.model}`;
    const Model = await loadModel(modelPath);
    if (!Model) return res.status(404).json({ message: 'Model not found' });

    const record = await Model.findById(req.params.id);
    if (!record) return res.status(404).json({ message: 'Record not found' });

    // Assuming a 'status' field exists and toggling between 'active' and 'inactive'
    if (record.status) {
      const current = record.status.toLowerCase();
      if (current === 'active') record.status = 'inactive';
      else if (current === 'inactive') record.status = 'active';
      else if (current === 'published') record.status = 'draft';
      else if (current === 'draft') record.status = 'published';
      
      await record.save();
    }
    
    return res.status(200).json(record);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
