import userModel from "../../../DB/Model/user.model.js";
import { generateToken, veryfiyToken } from "../../Utils/generate&verfiyToken.js";
import { compary, hash } from "../../Utils/hash&compary.js";


export const authModule = async (req, res, next) => {
    const users = await userModel.find({});
    return res.json({ message: "Auth Module", users });
}
export const signUp = async (req, res, next) => {
    const { userName, mil_no, password } = req.body;
    if (await userModel.findOne({ mil_no: mil_no.toLowerCase() })) {
        return next(new Error("user already exist", { cause: 409 }))
    }
    // hashPassword
    const hashPassword = hash({ plaintext: password })
    // create user
    const user = await userModel.create({ userName, mil_no, password: hashPassword })
    return res.status(201).json({ message: "Done", user: user._id })
}
export const login = async (req, res, next) => {
    const { mil_no, password } = req.body;
    const user = await userModel.findOne({ mil_no: mil_no.toLowerCase() });
    if (!user) {
        return next(new Error("User not Register"), { cause: 404 });
    }
    if (!compary({ plaintext: password, hashValue: user.password })) {
        return next(new Error("In-valid login data."), { cause: 409 });
    }
    const access_token = generateToken({ payload: { id: user._id, role: user.role, userName: user.userName } });
    const refrash_token = generateToken({ payload: { id: user._id, role: user.role, userName: user.userName } });
    user.status = "online";
    await user.save();
    return res.status(200).json({ message: "Done", access_token, refrash_token });
}









export const createAdmin = async (req, res, next) => {
    const { email } = req.body;
    if (!await userModel.findOne({ email })) {
        return next(new Error("user not found", { cause: 404 }));
    }
    const admin = await userModel.findOneAndUpdate({ email }, { role: "Admin" }, { new: true });
    if (!admin) {
        return next(new Error("user not found or update", { cause: 409 }));
    }
    return res.status(201).json({ message: "Done", newAdmin: admin.role });
}
export const updateAdminToUser = async (req, res, next) => {
    const { email } = req.body;
    if (!await userModel.findOne({ email })) {
        return next(new Error("user not found", { cause: 404 }));
    }
    const user = await userModel.findOneAndUpdate({ email, role: "Admin" }, { role: "User" }, { new: true });
    if (!user) {
        return next(new Error("user not found or update", { cause: 409 }));
    }
    return res.status(201).json({ message: "Done", user: user.role });
}


