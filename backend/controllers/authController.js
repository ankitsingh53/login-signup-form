import express from 'express';
import { pool } from '../config/db.js';
import { comparePassword, hashPassword } from '../services/hashService.js';
import { generateToken } from '../services/jwtService.js';

export const register = async (req, res)=>{
    try {
    
        const {name, email, password} = req.body

        if(!name || !email || !password){
           return res.status(400).json("All fields Required")
        }

       const result = await pool.query('SELECT * FROM users WHERE email = $1',[email]);
       if(result.rows.length > 0)
       return res.status(400).json({message: "User Already Exist"});

       const hashPass = await hashPassword(password);

       pool.query('INSERT INTO users(name, email, password) VALUES ($1, $2, $3)',[name,email,hashPass])
       res.status(201).json({message: "User registered Successfully"})
        
    } catch (err) {
        res.status(500).json("Error:", err)
    }
}

export const login = async (req, res)=>{
    try {
        const {email, password} = req.body;
        console.log(email)

    if(!email || !password){
       return res.status(400).json({message: "All field required"})
    }

    const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    if(user.rows.length === 0){
       return res.status(400).json({message: "Invalid user, Please sign up"})
    }

    const userData = user.rows[0];

    const isMatch = comparePassword(password, userData.password)

    if(!isMatch){
      return  res.status(400).json({message: "Invalid password"})
    }

    const token = generateToken({id: userData.id, email: userData.email})
    res.cookie('token', token, {
        httpOnly: true,
        secure: true,
        sameSite: 'Strict',
        maxAge: 7*24*60*60*1000 
    })
    res.json({message: "User login successfully"})
        
    } catch (err) {
        console.log(err)
        res.status(500).json({err: err.message});
    }
}

export const profile = async (req, res)=>{
    res.json({
        message: "Welcome to the Profile",
        user: req.user
    })
}