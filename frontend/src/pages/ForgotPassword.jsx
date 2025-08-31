import React, { useContext, useState } from 'react'
import assets from '../assets/assets'
import { useNavigate } from 'react-router';
import { AuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const ForgotPassword = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [isEmailSubmitted, setEmailSubmitted] = useState(false);
    const navigate = useNavigate();

    const {axios} = useContext(AuthContext);

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        if( !isEmailSubmitted){
            
            if( email.trim() == ""){
                return toast.error("Please Enter your email");
            }

            const {data} = await axios.post("/api/auth/send-reset-otp", {
                email
            });

            // console.log('send otp',data);

            if( data.success){
                toast.success(data.message);
                setEmailSubmitted(true);
            }
            else{
                toast.error(data.message);
            }

            return;
        }

            if( password !== confirmPassword){
                return toast.error("new password and confirm password don't matches");
            }

            const {data} = await axios.post("/api/auth/reset-password", {
                email,
                otp,
                newPassword:password
            });

            if( data.success){
                toast.success(data.message);
                navigate("/login");
            }
            else{
                toast.error(data.message);
            }
    }

  return (
    <div className=' min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>

        <img src={assets.logo_big} className=' w-[min(300vw,250px)]' alt="" />

        <form className=" border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg"
        onSubmit={onSubmitHandler}
        >

            <h2 className=' font-medium text-2xl flex justify-between items-center'>
                
                Change Password

            </h2>

            {
                !isEmailSubmitted &&
                <input type="email"
                className=' p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
                placeholder='Enter your Email'
                required
                value={email}
                onChange={(e) => {
                    setEmail(e.target.value);
                }}
                />
            }

            {
                isEmailSubmitted &&
               ( 
                <>
                    <input type="password"
                    className=' p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
                    placeholder='Enter the OTP'
                    required
                    value={otp}
                    onChange={(e) => {
                        setOtp(e.target.value);
                    }}
                    />

                    <input type="password"
                    className=' p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
                    placeholder='Password'
                    required
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                    }}
                    />

                    <input type="password"
                    className=' p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
                    placeholder='Confirm Password'
                    required
                    value={confirmPassword}
                    onChange={(e) => {
                        setConfirmPassword(e.target.value);
                    }}
                    />
                </>
               )
            }

            

            <button
            type='submit'
            className=' py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer
            '
            >
                {isEmailSubmitted ? "Send Otp" : "Change Pasword"}
            </button>

        </form>

    </div>
  )
}

export default ForgotPassword