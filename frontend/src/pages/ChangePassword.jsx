import React, { useContext, useState } from 'react'
import assets from '../assets/assets';
import { AuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';

const ChangePassword = () => {

    const {authUser, axios} = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (e) => {

        try {
            
            e.preventDefault();

            if( newPassword != confirmPassword){
                return toast.error("new password and confirm password doesn't match");
            }


            const {data} = await axios.post("/api/auth/change-password", {
                oldPassword,
                newPassword
            });

            if( data.success){
                toast.success(data.message);
                navigate("/");
            }
            else{
                toast.error( data.message)
            }
            
        } catch (error) {
            toast.error(error.message);
        }
    }

  return (
    <div className=' min-h-screen bg-cover bg-no-repeat flex items-center justify-center'>

        <div className=" w-3/5  max-w-2xl backdrop-blur-2xl text-gray-300 border-2 border-gray-600 flex items-center justify-between max-sm:flex-col-reverse rounded-lg">

            <form className=' flex flex-col gap-5 p-10 flex-1'
            onSubmit={handleSubmit}
            >

                <h3 className=' text-lg'>
                    Change Password
                </h3>

                <input 
                    type="text" 
                    required
                    placeholder='Enter your old password'
                    className=' p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500' 
                    onChange={(e) => {
                        setOldPassword(e.target.value);
                    }}
                    value={oldPassword}
                />

                <input 
                    type="text" 
                    required
                    placeholder='Enter new password'
                    className=' p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500' 
                    onChange={(e) => {
                        setNewPassword(e.target.value);
                    }}
                    value={newPassword}
                />

                <input 
                    type="text" 
                    required
                    placeholder='confirm your new password'
                    className=' p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500' 
                    onChange={(e) => {
                        setConfirmPassword(e.target.value);
                    }}
                    value={confirmPassword}
                />
                
                <button
                type='submit'
                className=' bg-gradient-to-r from-purple-400 to-violet-600 text-white p-2 rounded-full text-lg cursor-pointer'
                >
                    Change Password
                </button>

            </form>

            <img src={ authUser?.profilePic || assets.logo_icon} className={` max-w-44 aspect-square rounded-full mx-10 max-sm:mt-10`} alt="" />

        </div>

    </div>
  )
}

export default ChangePassword