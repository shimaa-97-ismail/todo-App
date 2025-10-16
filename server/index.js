import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import todoRoutes from './routes/todo.js';
import userRoutes from './routes/user.js';
import authRoutes from './routes/auth.js';
import auth from './middlewares/auth.js';
import dotenv from 'dotenv';
dotenv.config();
const app=express();

mongoose.connect("mongodb://localhost:27017/todoApp").then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.error("Failed to connect to MongoDB", err);
})

//cors

app.use(cors({
    origin: '*', // Adjust this to your frontend's URL
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true // Allow credentials if needed
}));
// Middleware to parse JSON bodies
app.use(express.json());

// Routes
app.use('/users',userRoutes);
app.use('/auth',authRoutes);
app.use(auth);
app.use('/todos',todoRoutes);
// Global error handling middleware
app.use((err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';
    res.status(status).json({ error: message });
});
const port=5000;
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
});

