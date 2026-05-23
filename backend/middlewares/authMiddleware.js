import { pool } from "../config/db.js";
import { verifyToken } from "../services/jwtService.js"
import cookieParser from "cookie-parser";

export const protect = async(req, res, next)=>{
    try {
        const token = req.cookies.token;
        console.log(token)
    if(!token){
       return res.status(401).json({message: "Not Authorized token"})
    }

    const decoded = verifyToken(token);

    console.log("decoded",decoded.id)

    const users = await pool.query('SELECT * FROM users WHERE id = $1',[decoded.id]);
    console.log(users)
    if( users.rows.length === 0){
        return res.status(401).json({message:"Not authorized, user not found"})
    }
    
    req.user = users.rows[0];
    next()
    
    } catch (error) {
        res.status(500).json({message: "Not authorized, token failed"})
    }
    
}