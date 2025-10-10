import User from "../models/user.js"

export const getAllUsers = async (req,res) => {
   try {
    const users = await User.find()
    res.status(200).json(users)
   } catch (error) {
    res.error.status(500).json({error:error.Message})
    
   }
};

export const getUserById = async (req,res) => {
  try {
    const user = await User.findById(req.params.id)
    if(!user) 
    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({error:error.Message})
  }
};

export const createUser = async (req,res) => {
   try {
     const newUser = new User(req.body) 
    const savedUser = await newUser.save()
    res.json({Message:"user created successfully", user:savedUser})
   } catch (error) {
    res.json({error:error})
   }
};

export const updateUser = async (req,res) => {
    try {
     const id = req.params.id;
        const user = await User.findOne({_id:id});
        if(!user) {
            return res.status(404).json({Message: "User Not Found"});
        }
        const userUpdate = await User.findByIdAndUpdate(id, req.body)
        res.status(201).json({Message:"User Update Successfully", User:userUpdate})
   } catch (error) {
     res.status(500).json({error:error})
   }
};

export const deleteUser = async (req,res) => {
    try {
          const user = await User.findByIdAndDelete(req.params.id)
          if(!user) {
            return res.status(404).json({Message:"User Not Found"})
          }
        res.json({Message:"User Delete Successfully"})
      } catch (error) {
        res.json({error:error})
      }
};

