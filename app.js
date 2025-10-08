import express from 'express';
import mongoose from 'mongoose';
import userRoutes from './routes/userRoutes.js';

const app = express();
// Middleware to parse JSON
app.use(express.json());

// db connection
const connectDB = async () => {
   try {
       await mongoose
        .connect('mongodb://127.0.0.1:27017/first_app')
        .then(() => console.log('DB Connected Successfully'));
} catch (error) {
        console.log(`Error: ${error}`);
        
};

};
connectDB();

// Use routs
app.use('/api/users', userRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server is running in http://localhost:${PORT}`));