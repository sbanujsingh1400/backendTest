import express from 'express'
import { loginUser } from '../controller/auth.controller';

const router = express.Router();

router.post('/login',(req,res,next)=>{

   return  loginUser(req,res,next);
})


export default router;