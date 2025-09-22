import { Router } from "express";
import { asyncHandle } from "../../Utils/errorHandle.js";
import { getAzkar } from "./Azkar.controller.js";


const azkarRouter = Router();

azkarRouter.get("/" , asyncHandle(getAzkar));

export default azkarRouter;