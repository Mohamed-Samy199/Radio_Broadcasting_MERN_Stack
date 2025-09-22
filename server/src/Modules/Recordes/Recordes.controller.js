import classModel from "../../../DB/Model/class.model.js";
import recordModel from "../../../DB/Model/recorde.model.js";


export const retriveRecords = async (req , res , next) => {
        const records = await recordModel.find().populate([
            {
            path: 'createdBy',
            select: 'userName'
        },{
            path: 'classId',
            select: 'name'
        }]); // جلب البيانات وربطها بالمستخدم والفئة
        res.status(200).json({ message: "تم استرجاع السجلات بنجاح", records });
}
export const retriveEachRecordsByClass = async (req , res , next) => {
    const {classId} = req.params;
    const records = await recordModel.find({classId}).populate([
        {
        path: 'createdBy',
        select: 'userName'
    },{
        path: 'classId',
        select: 'name'
    }]); // جلب البيانات وربطها بالمستخدم والفئة
    res.status(200).json({ message: "تم استرجاع السجلات بنجاح", records });
}

export const addRecord = async (req, res, next) => {
    const { name, singer } = req.body;
    const { classId } = req.params;
        if (!name || !singer || !req.file) {
            return res.status(400).json({ error: "الرجاء ملء جميع الحقول وتحميل ملف." });
        }

        if (!await classModel.findById(classId)) {
            return next(new Error("not exsit classId" , {cause : 401}) )
        }
        const newRecord = await recordModel.create({
            name,
            singer,
            cover: `http://localhost:${process.env.PORT}/uploads/cover.jpg`, // صورة ثابتة
            musicSrc: `http://localhost:${process.env.PORT}/uploads/${req.file.filename}`,
            createdBy : req.user._id,
            classId
        });
        res.status(201).json({ message: "تمت الإضافة بنجاح", record: newRecord });
}