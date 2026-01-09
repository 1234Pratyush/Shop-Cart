import express from 'express'
import dotenv  from 'dotenv'
import cookieParser from 'cookie-parser'
import connectDB from './config/database.js';
import userRoute from './routes/user.route.js';
import cors from 'cors'


dotenv.config();
const app  = express();

// CORS must be first
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));

app.use(cookieParser());
app.use(express.json());


const PORT=process.env.PORT || 3000


app.use('/api/user',userRoute)

const startServer = async()=>{
    try{
        await connectDB()
      app.listen(PORT,()=>{
        console.log("Server is running on port",PORT)
      })
    }
    catch(err){
        console.log("Server connection error",err.message);
    }
}

startServer()