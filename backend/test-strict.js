const mongoose = require('mongoose');
const Schema = new mongoose.Schema({ name: String }, { strict: true });
const TestModel = mongoose.model('TestModel', Schema);

TestModel.schema.set('strict', false);

const doc = new TestModel({ name: 'Hello', extra: 'World' });
console.log(doc.toObject());
