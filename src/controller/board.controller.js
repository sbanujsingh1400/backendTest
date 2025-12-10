import bcrypt from 'bcrypt'
import prisma from '../configs/prisma';
import jwt from 'jsonwebtoken';

export const createBoard =async  (req,res,next)=>{
   
  try{
    // Board → id, title, ownerId, deletedAt
    const {title, ownerId}= req.body;
 

    if(!title || !ownerId){
        return res.status(500).json({success:false,message:'title and ownerId is required'});
    }

 await prisma.Board.create({data:{title,ownerId}})


    return res.status(200).json({success:true,message:'board created successfully '});
    
 

  }catch (error){
   console.log(error);
 return res.status(500).json({success:true,message:'some error occured'});
  }

}