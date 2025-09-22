import { auth } from "../../Middelware/authuntication.js";
import { Router } from "express";
import { asyncHandle } from "../../Utils/errorHandle.js";
import { addRecord , retriveEachRecordsByClass, retriveRecords} from "./recordes.controller.js";
// import { multerUpload } from "../../Utils/multerPlayer.js";
import { endPoint } from "./Recordes.endPoint.js";
import { upload } from "../../Utils/multerPlayer.js";

const recordRouter = Router();

recordRouter.post("/:classId", auth(endPoint.user), upload.single("musicSrc"), asyncHandle(addRecord));

// recordRouter.post("/:classId" , auth(endPoint.user) , multerUpload.single("musicSrc") ,  asyncHandle(addRecord));
recordRouter.get("/:classId" ,  asyncHandle(retriveEachRecordsByClass));
recordRouter.get("/" ,  asyncHandle(retriveRecords));

export default  recordRouter;