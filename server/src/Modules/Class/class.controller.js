import classModel from "../../../DB/Model/class.model.js";

export const retriveClasses = async (req , res) => {
    const clesses = await classModel.find({});
    return res.status(200).json({message : "تم استرجاع الفئات بنجاح" , clesses});
}
export const addClass = async (req , res , next) => {
    const {name} = req.body;

    if (!name) {
        return next(new Error("not found name" , {cause : 404}))
    }

    const addclasses = await classModel.create({name , createdBy : req.user._id});
    return res.status(201).json({message : "Done" , classes : addclasses});
}