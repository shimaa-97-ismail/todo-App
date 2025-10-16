import jwt from 'jsonwebtoken';
import userModel from '../models/user.js';

const authMiddleware = async (req, res, next) => {
    try {

        const {authorization} = req.headers
    
        
        if (!authorization  || !authorization.startsWith("Bearer ")) {
            return res.status(401).send({ message: 'No token provided' });
        }
           const token= authorization.split(' ')[1];
        console.log(token);
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
       console.log(decoded);
       
        req.user = await userModel.findById(decoded.id);
        next();
        // .select('-password')

    } catch (error) {
        console.log(error);
        res.status(500).send({ message: 'Error in auth middleware' });
    }
};
export default authMiddleware;
// const auth = async (req, res, next) => {
//   try {
//     const { authorization: jwtToken } = req.headers;

//     if (!jwtToken) {
//       return res.status(401).json({ message: 'Authorization header required' });
//     }

//     const payload = jwt.verify(jwtToken, 'dwvvwevew2428024vjvwevwv');

//     const user = await User.findOne({ username: payload.username });

//     if (!user) {
//       return res.status(401).json({ message: 'User not found' });
//     }

//     req.user = user;
//     next();
//   } catch (error) {
//     res.status(401).json({ message: 'Invalid Token', error });
//   }
// };