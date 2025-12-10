 import express from 'express'
import authRouter from './routes/auth.routes';
import cookieParser from 'cookie-parser';
import boardRouter from './routes/auth.routes';

 const app = express();
  app.use(express.json())
  app.use(express.urlencoded());
  app.use(cookieParser());

 app.use('/auth',authRouter); 
 app.use('/boards',boardRouter); 





 export default app;
 