import cloudinary from "../lib/cloudinary.js";
import transporter from "../lib/nodeMailer.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

// sign up new user
export const signup = async (req, res) => {
    try {

        const {fullName, email, password, bio} = req.body;

        if( !fullName || !email || !password || !bio ){
            return res.json({
                message: "Please fill in all fields", 
                success: false
            });
        }

        const user = await User.findOne({
            email 
        });

        if( user ){
            return res.json({
                success: false,
                message: "Account already exists"
            });
        }

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            fullName,
            email,
            password: hashedPassword,
            bio
        });

        const token = generateToken( newUser._id);

        return res.json({
            success: true,
            message: "Account created successfully",
            userData: newUser,
            token
        });

    }
    catch(err){
        return res.json({
            success: false,
            message: err.message
        });
    }
}

// login
export const login = async (req, res) => {

    try {

        const {email, password} = req.body;

        const user = await User.findOne({email});

        if( !user){
            return res.json({
                success: false,
                message: "User not exits with this email"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if ( ! isPasswordCorrect){
            return res.json({
                success: false,
                message: "Invalid password"
            });
        }

        const token = generateToken(user._id);

        return res.json({
            success: true,
            message: "User Login successfully",
            userData: user,
            token
        });

    }
    catch(err){
        return res.json({
            success: false,
            message: err.message
        });
    }
}

export const checkAuth = (req, res) => {
    return res.json({
        success: true,
        user: req.user,
        message: "User is authenticated",
    });
}

// update profile
export const updateProfile = async (req, res) => {

    try{

        const { profilePic, bio, fullName} = req.body;

        const userId = req.user._id;
        let updatedUser;

        if( !profilePic){
            updatedUser = await User.findByIdAndUpdate( userId, {
                bio,
                fullName
            },{
                new: true
            });
        }
        else{
            const upload = await cloudinary.uploader.upload(profilePic);

            updatedUser = await User.findByIdAndUpdate(
                userId, {
                    profilePic: upload.secure_url,
                    bio,
                    fullName
                },{
                    new: true
                }
            );
        }

        return res.json({
            success: true,
            message: "User Updated Successfully",
            user: updatedUser
        })

    }
    catch(err){
        return res.json({
            success: false,
            message: err.message
        });
    }

}

export const changePassword = async (req, res) => {
    try {

        const {oldPassword, newPassword} = req.body;
        const id = req.user._id;

        if( !oldPassword || !newPassword ){
            return res.json({
                message: "Please fill in all fields", 
                success: false
            });
        }

        const user = await User.findById( id );

        // console.log('user',user);

        const isMatch = await bcrypt.compare( oldPassword ,user.password);

        if( !isMatch){
            return res.json({
                message: "Please enter your correct old password", 
                success: false
            });
        }

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(newPassword, salt);

        user.password = hashedPassword;
        user.save();

        return res.json({
            success: true,
            message: "Password Updated Successfully"
        });

    }
    catch(err){
        return res.json({
            success: false,
            message: err.message
        });
    }
}

export const sendResetOtp = async ( req, res) => {

    try{

        const {email} = req.body;

        if( !email ){
            return res.json({
                success: false,
                message: "Email is required"
            });
        }

        const user = await User.findOne({
            email: email
        });

        if( !user){
            return res.json({
                success: false,
                message: "User not Found",
            })
        }

        const otp = Math.floor( 100000 + Math.random()*90000);

        user.resetOtp = otp;
        user.resetOtpExpiredAt = Date.now() + 15  * 60 * 1000;

        await user.save();

        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Password Reset OTP",
            text: `Your OTP for resetting your password is ${otp}. Use this OTP to reset your password within 15 minutes.`,
        }

        await transporter.sendMail( mailOptions);

        return res.json({
            success: true,
            message: "Reset OTP Send on Email"
        });

    }
    catch(err){
        return res.json({
            success: false,
            message: err.message
        });
    }

}

export const resetPassword = async ( req, res) => {

    try{

        const {email, otp, newPassword} = req.body;

        if( !email || !otp || !newPassword ){
            return res.json({
                success: false,
                message: "Missing Details"
            })
        }

        const user = await User.findOne({
            email: email
        });

        if( !user ){
            return res.json({
                success: false,
                message: "User Not Found"
            });
        }

        if( user.resetOtp === "" || user.resetOtp != otp ){
            return res.json({
                success: false,
                message: "Invaild OTP",
            })
        }

        if( user.resetOtpExpiredAt < Date.now() ){
            return res.json({
                success: false,
                message: "OTP Expired",
            })
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetOtp = '';
        user.resetOtpExpiredAt = 0;

        await user.save();

        return res.json({
            success: true,
            message: "Password Reset Successfully",
        });
        
    }
    catch(err){
        return res.json({
            success: false,
            message: err.message
        });
    }

}