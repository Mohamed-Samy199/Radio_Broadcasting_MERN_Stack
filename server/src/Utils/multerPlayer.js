// import multer from "multer";
// import path from "path";
// import fs from "fs";
// import express from "express";
// import { fileURLToPath } from "url";

// const app = express();

// // ✅ إنشاء `__dirname` في ES Module
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // ✅ السماح بالوصول إلى الملفات الثابتة
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // ✅ إعداد Multer لرفع الملفات
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         const uploadPath = path.join(__dirname, "uploads");
//         if (!fs.existsSync(uploadPath)) {
//             fs.mkdirSync(uploadPath, { recursive: true });  // ✅ إضافة { recursive: true } لإنشاء المجلدات إذا لم تكن موجودة
//         }
//         cb(null, uploadPath);
//     },
//     filename: (req, file, cb) => {
//         cb(null, `${Date.now()}-${file.originalname}`);
//     },
// });

// export const multerUpload = multer({ storage });
import multer from "multer";
import path from "path";
import fs from "fs";
import express from "express";
import { fileURLToPath } from "url";

const app = express();

// ✅ إنشاء `__dirname` في ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ السماح بالوصول إلى الملفات الثابتة
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ إعداد Multer لرفع الملفات
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = path.join(__dirname, "uploads");
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });  // ✅ إضافة { recursive: true } لإنشاء المجلدات إذا لم تكن موجودة
        }
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});

export const upload = multer({ storage });

export const addRecord = async (req, res, next) => {
    const { name, singer } = req.body;
    const { classId } = req.params;
    if (!name || !singer || !req.file) {
        return res.status(400).json({ error: "الرجاء ملء جميع الحقول وتحميل ملف." });
    }

    if (!await classModel.findById(classId)) {
        return next(new Error("not exist classId", { cause: 401 }));
    }

    const newRecord = await recordModel.create({
        name,
        singer,
        cover: `http://localhost:${process.env.PORT}/uploads/cover.jpg`, // صورة ثابتة
        musicSrc: `http://localhost:${process.env.PORT}/uploads/${req.file.filename}`,
        createdBy: req.user._id,
        classId
    });
    res.status(201).json({ message: "تمت الإضافة بنجاح", record: newRecord });
};


