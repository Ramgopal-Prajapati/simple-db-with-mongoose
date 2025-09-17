let mongoose = require('mongoose');
let Schema = mongoose.Schema;

let enquerySchema = new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true
    }

});

let Enquery = mongoose.model('Enquery',enquerySchema);
module.exports = Enquery;