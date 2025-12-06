import User from "../models/auth.model.js";
import jwt from 'jsonwebtoken'

 export const register=async( req,res)=>{
    try {
        const {name,email,role,password}=req.body;
        if(!name || !email || !role ||!password){
           return res.json({message:"All fields are required",success:false});
        }
        const user= await User.findOne({email});
        if(user){
           return res.json({success:false,message:"User already exist"});
        }

        await User.create({
            name,
            email,
            role,
            password
        })

        res.json({success:true,message:"User registered successfully"});
    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
    }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role }, 
      process.env.JWT_SECRET,            
      { expiresIn: "7d" }                
    );

    res.cookie("token", token, {
      httpOnly: true,   
      secure: false,    
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000 
    });

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};
