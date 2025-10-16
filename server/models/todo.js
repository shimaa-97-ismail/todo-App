
import mongoose from 'mongoose';

const Schema = mongoose.Schema;
const todoSchema = new Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'todoUser',
        required: true
    },
    title: {
        type: String,
        required: true,
        min: 3, 
        max: 20,
        
    },
    status:{
        type: String,
        enum: ['to-do', 'in-progress', 'completed'],
        default: 'to-do'
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {    
        type: Date,
        default: Date.now,
    }
});

const todoModel= mongoose.model('Todo', todoSchema);
export default todoModel;