import express from 'express'
import { configDotenv } from 'dotenv'
import { pool } from './config/db.js';
import { router } from './routes/auth.js';
import cors from 'cors'
import cookieParser from 'cookie-parser';


const app = express();

configDotenv();

app.use(cookieParser())

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
})
)
app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.get('/', (req, res)=>{
    res.status(200).send("<h1>Welcome to Login&SignUp</h1>")
})

app.use('/api/auth', router);

const PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log(`Server is running at ${PORT}`)
})