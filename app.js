import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';


import userRoutes from './routes/userRoutes.js';

dotenv.config()

const app = express();
// Middleware to parse JSON
app.use(express.json());

const PORT = process.env.PORT



// db connection
const connectDB = async () => {
   try {
       await mongoose
        .connect(process.env.MONGO_URI)
        .then(() => console.log('DB Connected Successfully'));
} catch (error) {
        console.log(`Error: ${error}`);
        
};

};
connectDB();

// Use routs
app.use('/api/users', userRoutes);


app.listen(PORT, () => console.log(`Server is running in http://localhost:${PORT}`));