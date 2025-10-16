import { Router } from "express";
const router = Router();
import userModel from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import authMiddleware from "../middlewares/auth.js";
// Register a new user
router.post("/register", async (req, res, next) => {
    try {
        const { userName, email, password } = req.body;
        console.log(req.body);
        
        if (!userName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const existingUser = await userModel.findOne({  $or: [{ email }, { userName }] });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        // const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await userModel.create({ userName, email, password });
        

 
        res.status(201).json({ data: newUser  });
    } catch (err) {
        next({ status: 500, message: err.message });
    }
});

// Login a user
router.post("/login", async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }   
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }   
        // Generate JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.status(200).json({ data: user, token });
    }
    catch (err) {
        next({ status: 500, message: err.message });
    }
});
//
router.get('/me', async (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      username: req.user.username,
      email: req.user.email
    }
  });
});
export default router;