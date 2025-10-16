import mongoose from "mongoose";
import bcrypt from 'bcryptjs';
const Schema = mongoose.Schema;

const userSchema = new Schema({
  userName: {
    type: String,
    required: true,
    min: 5,
    max: 20,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    min: 8,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  
}, {
    toJSON: {
      transform: (doc, ret, options) => {
        // delete ret.password;
        delete ret.__v;
        return ret;
      },
    },
  });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
   try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const userModel= mongoose.model("todoUser", userSchema);
export default userModel 