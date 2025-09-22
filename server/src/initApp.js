import morgan from "morgan";
import authRouter from "./Modules/Auth/auth.router.js";
import { globalErrorHandle } from "./Utils/errorHandle.js";
import cors from "cors"
import chalk from "chalk";
import compression from "compression";
import DBConnect from "../DB/connection.js";

import multer from "multer";
import path from "path";
import fs from "fs";
import azkarRouter from "./Modules/Azkar/Azkar.router.js";
import classRouter from "./Modules/Class/Class.router.js";
import recordRouter from "./Modules/Recordes/Records.router.js";
import classModel from "../DB/Model/class.model.js";
import recordModel from "../DB/Model/recorde.model.js";
import { auth } from "./Middelware/authuntication.js";
import { endPoint } from "./Modules/Recordes/Recordes.endPoint.js";



// إعداد المجلد الحالي للعمل مع ES Modules
const __dirname = path.resolve();

const initApp = (app, express) => {
    app.use(cors({}));
    app.use(express.json());
    app.use((req, res, next) => {
        console.log(chalk.red(req.header("origin")));
        next();
    });

    if (process.env.MOOD == "DEV") {
        app.use(morgan("dev"));
    } else {
        app.use(morgan("combined"));
    }

    // السماح بالوصول إلى الملفات الثابتة
    app.use("/uploads", express.static(path.join(__dirname, "uploads")));

    // إعداد Multer لرفع الملفات
    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            const uploadPath = path.join(__dirname, "uploads");
            if (!fs.existsSync(uploadPath)) {
                fs.mkdirSync(uploadPath);
            }
            cb(null, uploadPath);
        },
        filename: (req, file, cb) => {
            cb(null, `${Date.now()}-${file.originalname}`);
        },
    });

    const upload = multer({ storage });

    // نقطة الوصول الرئيسية
    app.get("/", (req, res) => {
        res.send("Camera");
    });

    app.use("/auth", authRouter);
    app.use("/azkar", azkarRouter);
    app.use("/clesses", classRouter);
    app.use("/records", recordRouter);

    // تخزين البيانات في الذاكرة
    let songs = [];

    // API لإضافة أغنية جديدة
    app.post(`/api/songs/:classId`, auth(endPoint.user), upload.single("musicSrc"), async (req, res) => {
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
    });

    // API لجلب جميع الأغاني
    app.get("/api/songs", (req, res) => {
        res.json(songs);
    });

    // معالجة الطلبات غير الصالحة
    app.all("*", (req, res, next) => {
        return res
            .status(404)
            .json({ message: "In-valid Router - cannot access this endpoint " + req.originalUrl });
    });

    app.use(compression());
    app.use(globalErrorHandle);
    DBConnect();
};


export default initApp;