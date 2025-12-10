import 'dotenv/config';
import redisClient from "./src/configs/redis.js";
import app from "./src/main.js";

const port = process.env.PORT;
app.listen(port,async()=>{
    console.log('server is listening to port 3001');
      await redisClient.connect();
      
    
})