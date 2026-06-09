import { Request, Response } from 'express';
import Config from '../../models/system/Config';
import defaultConfigs from '../../config/defaultConfigs.json';
import defaultModules from '../../config/defaultModules.json';

export const getPreRequisite = async (req: Request, res: Response) => {
  try {
    console.log('--- GET PRE REQUISITE CALLED ---');
    // Determine the tenant ID from the middleware
    // If req.tenant is available, it means it's a tenant-scoped request
    const tenantId = (req as any).tenant?._id;
    const isAuthenticated = !!(req as any).user;

    // 1. Flatten the default config from the JSON file
    // The JSON is structured as { category: [ { name, value, is_public, is_secret } ] }
    const mergedConfig: Record<string, Record<string, any>> = {};
    const defaultSchema: Record<string, any> = defaultConfigs;

    for (const [category, items] of Object.entries(defaultSchema)) {
      if (!mergedConfig[category]) {
        mergedConfig[category] = {};
      }
      for (const item of (items as any[])) {
        mergedConfig[category][item.name] = {
          value: item.value,
          is_public: !!item.is_public,
          is_secret: !!item.is_secret,
        };
      }
    }

    // 2. Fetch Global Configs (tenantId is null)
    const globalConfigs = await Config.find({ tenantId: null }).lean();
    globalConfigs.forEach(item => {
      const category = item.category || 'general';
      if (!mergedConfig[category]) mergedConfig[category] = {};
      
      // Merge with default or create new
      mergedConfig[category][item.name] = {
        ...mergedConfig[category][item.name],
        value: item.value,
        is_public: item.is_public,
      };
    });

    // 3. Fetch Tenant Configs (if applicable)
    if (tenantId) {
      const tenantConfigs = await Config.find({ tenantId }).lean();
      tenantConfigs.forEach(item => {
        const category = item.category || 'general';
        if (!mergedConfig[category]) mergedConfig[category] = {};
        
        mergedConfig[category][item.name] = {
          ...mergedConfig[category][item.name],
          value: item.value,
          is_public: item.is_public,
        };
      });
    }

    // 4. Format and apply filters (masking, public only)
    const finalConfig: Record<string, Record<string, any>> = {};

    for (const [category, items] of Object.entries(mergedConfig)) {
      finalConfig[category] = {};
      for (const [name, meta] of Object.entries(items)) {
        // If not authenticated and item is not public, hide it completely (Laravel behavior)
        if (!isAuthenticated && !meta.is_public) {
          continue;
        }

        // Mask secrets (e.g. API keys) by replacing with asterisks or empty
        let val = meta.value;
        if (meta.is_secret) {
          val = val ? '******' : '';
        }

        finalConfig[category][name] = val;
      }
    }

    // 5. Apply Laravel-specific string-to-array transformations
    if (finalConfig.system?.currencies && typeof finalConfig.system.currencies === 'string') {
      finalConfig.system.currencies = finalConfig.system.currencies.split(',');
    }
    if (finalConfig.student?.services && typeof finalConfig.student.services === 'string') {
      finalConfig.student.services = finalConfig.student.services.split(',');
    }
    if (finalConfig.employee?.default_employee_types && typeof finalConfig.employee.default_employee_types === 'string') {
      finalConfig.employee.default_employee_types = finalConfig.employee.default_employee_types.split(',');
    }

    // 6. Support type filtering (e.g. ?type=system)
    if (req.query.type) {
      const typeStr = req.query.type as string;
      // If type exists in the top level config, return just that segment
      if (finalConfig[typeStr]) {
        return res.status(200).json(finalConfig[typeStr]);
      }
    }

    return res.status(200).json(finalConfig);

  } catch (error: any) {
    console.error('Config fetch error:', error);
    res.status(500).json({ message: 'Failed to retrieve configurations' });
  }
};

export const fetchConfig = async (req: Request, res: Response) => {
    console.log('--- FETCH CONFIG CALLED ---');
    // This could just reuse getPreRequisite or have specialized logic
    return getPreRequisite(req, res);
};

export const storeConfig = async (req: Request, res: Response) => {
    try {
        const tenantId = (req as any).tenant?._id;
        const configData = req.body; // e.g. { category: 'system', name: 'app_name', value: 'New Name' }
        
        // Prevent saving masked secrets back to the database
        if (configData.value === '******') {
            return res.status(200).json({ message: 'Secret unchanged, skipped.' });
        }

        // Upsert the configuration record
        const updatedConfig = await Config.findOneAndUpdate(
            { name: configData.name, tenantId: tenantId || null },
            { 
                $set: { 
                    value: configData.value, 
                    category: configData.category || 'general',
                    is_public: configData.is_public !== undefined ? configData.is_public : false
                } 
            },
            { upsert: true, new: true }
        );

        res.status(200).json({ message: 'Configuration updated', config: updatedConfig });
    } catch (error: any) {
        res.status(500).json({ message: 'Failed to update configuration' });
    }
}

export const getModulePreRequisite = async (req: Request, res: Response) => {
    try {
        const tenantId = (req as any).tenant?._id;
        
        // Fetch custom module settings if they exist
        const moduleConfig = await Config.findOne({ name: 'module', tenantId: tenantId || null }).lean();
        
        // The default modules from json
        const systemModules = defaultModules || [];
        const customValues = moduleConfig?.value || [];

        // Merge custom module settings (visibility, position) with default settings
        const modules = (systemModules as any[]).map(module => {
            const customModule = customValues.find((m: any) => m.name === module.name) || {};
            const visibility = customModule.visibility !== undefined ? customModule.visibility : true;
            
            return {
                name: module.name,
                label: module.label || module.name,
                position: customModule.position || 0,
                visibility: !!visibility,
                children: (module.children || []).map((child: any) => {
                    const customChild = (customModule.children || []).find((c: any) => c.name === child.name) || {};
                    const childVis = customChild.visibility !== undefined ? customChild.visibility : true;
                    return {
                        name: child.name,
                        label: child.label || child.name,
                        visibility: !!childVis
                    };
                })
            };
        }).sort((a, b) => a.position - b.position);

        return res.status(200).json({ modules });
    } catch (error: any) {
        console.error('Module config fetch error:', error);
        res.status(500).json({ message: 'Failed to retrieve module configurations' });
    }
};

export const uploadAsset = async (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        // Generate the URL for the uploaded file
        // The file is saved in public/uploads/assets, which is served statically at /uploads/assets
        const fileUrl = `/uploads/assets/${req.file.filename}`;

        res.status(200).json({ url: fileUrl, message: 'File uploaded successfully' });
    } catch (error) {
        console.error('File upload error:', error);
        res.status(500).json({ message: 'File upload failed' });
    }
};
