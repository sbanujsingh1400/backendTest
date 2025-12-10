import express from 'express'
import { createBoard,fetchBoard } from '../controller/board.controller';


const router = express.Router();

router.get('/',(req,res,next)=>{

    return  fetchBoard(req,res,next);
 })

router.post('/',(req,res,next)=>{

   return  createBoard(req,res,next);
})


export default router;