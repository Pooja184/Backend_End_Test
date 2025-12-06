import { Router } from "express";
import { isAuthenticated } from "../middlewares/tokenDecoder.js";
import { isCustomer } from "../middlewares/isCustomer.js";
import { createBooking } from "../controllers/owner.js";

const customerRouter=Router();

customerRouter.post('/booking',isAuthenticated,isCustomer,createBooking)

export default customerRouter;