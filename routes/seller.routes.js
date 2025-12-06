import { Router } from "express";
import { isOwner } from "../middlewares/isRoleOwner.js";
import { createProperty } from "../controllers/addProperty.js";
import { isAuthenticated } from "../middlewares/tokenDecoder.js";

const ownerRouter=Router();

ownerRouter.post('/add-property',isAuthenticated,isOwner,createProperty)

export default ownerRouter;