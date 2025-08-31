import cloudinary from "../lib/cloudinary.js";
import Message from "../models/Message.js";
import User from "../models/User.js";
import { io, userSocketMap } from "../server.js";

// get all users except the logged in user
export const getUsersForSiderbar = async ( req, res) => {

    try{

        const userId = req.user._id;

        const filteredUsers = await User.find({
            _id: { $ne: userId }
        }).select("-password");

        // count number of messages not seen
        const unseenMessages = {};

        const promises = filteredUsers.map( async (user) => {

            const messages = await Message.find({
                senderId: user._id,
                reciverId: userId,
                seen: false
            });

            if( messages.length > 0){
                unseenMessages[user._id] = messages.length;
            }
        });

        await Promise.all(promises);

        return res.json({
            success: true,
            users : filteredUsers,
            unseenMessages
        });
    }
    catch(err){
        return res.json({
            success: false,
            message: err.message
        });
    }

}

// get all messages for selected user
export const getMessages = async ( req , res) => {

    try{

        const {id:selectedUserId} = req.params;
        const myId = req.user._id;

        const messages = await Message.find({
            $or: [
                {senderId: myId, reciverId: selectedUserId},
                {senderId: selectedUserId, reciverId: myId}
            ]
        });

        await Message.updateMany({
            senderId: selectedUserId, reciverId: myId
        },{
            seen: true
        });

        return res.json({
            success: true,
            messages
        });

    }
    catch(err){
        return res.json({
            success: false,
            message: err.message
        });
    }
}

// api to mark message as seen using message id
export const markMessageAsSeen = async ( req , res) => {

    try{

        const {id} = req.params;

        await Message.findByIdAndUpdate(id,{
            seen: true
        });

        return res.json({
            success: true
        });

    }
    catch(err){
        return res.json({
            success: false,
            message: err.message
        });
    }

}

// send message to selected user
export const sendMessage = async (req, res) => {
    try {

        const {text, image} = req.body;
        const reciverId = req.params.id;
        const senderId = req.user._id;

        // console.log('senderId', senderId);
        // console.log('reciverId', reciverId);

        let imageUrl;

        if( image ){

            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;

        }

        const newMessage = await Message.create({
            senderId: senderId,
            reciverId,
            text,
            image: imageUrl
        });

        const receiverSocketId = userSocketMap[reciverId];

        if( receiverSocketId){
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }

        // console.log('newMessage', newMessage);

        return res.json({
            success: true,
            message: 'message sent successfully',
            newMessage
        });
        
    }
    catch(err){
        return res.json({
            success: false,
            message: err.message
        });
    }
}