import { auth } from "../../Middelware/authuntication.js";
import { Router } from "express";
import { endPoint } from "./Class.endPoint.js";
import { asyncHandle } from "../../Utils/errorHandle.js";
import { addClass, retriveClasses } from "./class.controller.js";

const classRouter = Router();

classRouter.post("/" , auth(endPoint.user) , asyncHandle(addClass));
classRouter.get("/" , asyncHandle(retriveClasses));

export default  classRouter;