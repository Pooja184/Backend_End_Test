import {Router} from 'express';
import authRouter from './auth.routes.js';
import ownerRouter from './seller.routes.js';
import customerRouter from './customer.routes.js';


const mainRouter=Router();

mainRouter.use('/auth',authRouter);
mainRouter.use('/owner',ownerRouter)
mainRouter.use('/customer',customerRouter)



export default mainRouter;