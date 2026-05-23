import {Pool} from 'pg'
import { configDotenv } from 'dotenv'

configDotenv();

export const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT)
})

pool.query(`CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY NOT NULL,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL
    ); 
`)

pool.on('connect', ()=>{
    console.log('Database connected');
})

pool.on('error', (err)=>{
    console.error("Unexpected Error:", err);
})