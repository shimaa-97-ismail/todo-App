
import {Router} from "express";
const router=Router();
import userModel from '../models/user.js';

// Create a new user
router.post('/', async (req, res, next) => {
  try { 
    const { userName ,firstName,lastName,password } = req.body;
    const newUser = new userModel({ userName, firstName, lastName, password });
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  }
 catch (err) {
    next(err);
 }});

// Get all users
router.get('/', async (req, res, next) => {
  try {
    const users = await userModel.find();
    if(users.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }
    res.status(200).json(users);
  }catch (err) {
    next(err);
 }});

// Get a user by ID
router.get('/:id', async (req, res, next) => {
    try {
    const user = await userModel.findById(req.params.id);
    if (!user) {
    //   return res.status(404).json({ message: "User not found" });
    next({ status: 404, message: "User not found" });
    }
    res.status(200).json(user);
  } catch (err) {
    next(err);
 }
});

// Update a user by ID
router.put('/:id', async (req, res, next) => {
  try {
    const updatedUser = await userModel.findByIdAndUpdate(
      req.params.id,{ ...req.body, updatedAt: Date.now() }, { new: true });
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    } 
    res.status(200).json(updatedUser);
  } catch (err) {
    next(err);
 }
});

// Delete a user by ID
router.delete('/:id', async (req, res, next) => {
    try {
    const deletedUser = await userModel.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    next(err);
 }});
export default router;