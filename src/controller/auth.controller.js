import bcrypt from 'bcrypt'
import prisma from '../configs/prisma';
import jwt from 'jsonwebtoken';

export const loginUser =async  (req,res,next)=>{
   
  try{
   
    const {email,password}= req.body;
 

    if(!email || !password){
        return res.status(500).json({success:false,message:'Email and password isrequired'});
    }

     const user = await prisma.User.findUnique({where:{email:email}});
  if(!user) return res.status(404).json({success:false,message:'user not found '});
    const bool = await bcrypt.compare(password,user.password)
    if(!bool){
        return res.status(500).json({success:false,message:'Invalid Password'});

    }

    const accessToken=  jwt.sign({email,role:user.role},'mysecret',{expiresIn:'5m'});
    const refreshToken=  jwt.sign({email,role:user.role},'mysecret',{expiresIn:'1500m'});

    res.cookie(accessToken);
    res.cookie(refreshToken);

    return res.status(200).json({success:true,message:'user successfully logged in '});
    
 

  }catch (error){
   console.log(error);
 return res.status(500).json({success:true,message:error});
  }

}


export const refreshUser =async  (req,res,next)=>{
   
    try{
     
      const {refreshToken}= req.cookie;
     
      const decoded = jwt.verify(refreshToken)
  
      if(!refreshToken || !decoded ){
          return res.status(500).json({success:false,message:'Invalid token or no toker provided'});
      }
        
        
       const user = await prisma.User.findUnique({where:{email:decoded.email}});
    if(!user) return res.status(404).json({success:false,message:'user not found '});
      
      const accessToken=  jwt.sign({email,role:user.role},'mysecret',{expiresIn:'5m'});
    //   const refreshToken=  jwt.sign({email,role:user.role},'mysecret',{expiresIn:'1500m'});
  
      res.cookie(accessToken);
    //   res.cookie({refreshToken});
  
      return res.status(200).json({success:true,message:'user successfully logged in '});
      
   
  
    }catch (error){
     console.log(error);
   return res.status(500).json({success:false,message:error});
    }
  
  }
  
  
  