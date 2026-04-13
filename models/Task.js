const mongoose = require('mongoose');

const taskschema = new mongoose.Schema({
    title: String,
    status: String
});
module.exports = mongoose.model('Task', taskschema);