import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import chalk from 'chalk';
import cookieParser from 'cookie-parser';
import cors from 'cors';

//User's Route :
import userRoute from './routes/User.route.js';
import companyRoute from './routes/Company.route.js';
import jobRoute from './routes/Job.route.js';
import applicationRoute from './routes/Application.route.js';

let server = express();
dotenv.config();


// DataBase Connection : 
mongoose.connect(process.env.Mongo_Url , {
    dbName : "Job_Portal",
}).then(() => {
    console.log(chalk.bgBlack.cyan("MongoDB Connected ..."))
}).catch((Error) => {
    console.error(Error);
})


//Middlewire's : 
server.use(express.json());
server.use(express.urlencoded({extended : true}));
server.use(cookieParser());
let corsConstant = { 
    origin : "http://localhost:5173",
    credentials: true,
}
server.use(cors(corsConstant));


//Basic Route :
server.get('/' , (req , res) => {
    res.send("api is Working ...")  
})


// //User Routes :
server.use("/api/user" , userRoute);
server.use("/api/company" , companyRoute);
server.use("/api/job" , jobRoute);
server.use("/api/application" , applicationRoute);

//Server.s Port :
let port = process.env.PORT || 8000;
server.listen(port , () => {
    console.log(chalk.green.bgYellow.bold(`Server Running At Port : http://localhost:${port}`));
})
 