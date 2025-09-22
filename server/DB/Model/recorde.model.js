import mongoose, { Schema, Types, model } from "mongoose";


const recordSchema = new Schema({
    name : {type : String , required : true},
    singer : {type : String , required : true},
    cover : { type: Object, required: true },
    musicSrc : { type: Object, required: true },
    createdBy : {type : Types.ObjectId , ref : "User" , required : true},
    classId : {type : Types.ObjectId , ref : "Class" , required : true}
}, {
    timestamps : true
});

const recordModel = mongoose.models.Record || model("Record" , recordSchema);

export default recordModel;