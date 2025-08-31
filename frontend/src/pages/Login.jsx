import React, { useContext, useState } from 'react'
import assets from '../assets/assets'
import { useNavigate } from 'react-router';
import { AuthContext } from '../../context/AuthContext';

const Login = () => {

    const [state, setState] = useState("Sign up");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [bio, setBio] = useState("");
    const [isDataSubmitted, setIsDataSubmitted] = useState(false);
    const navigate = useNavigate();

    const {login} = useContext(AuthContext);

    const onSubmitHandler = (e) => {
        e.preventDefault();

        if( state === "Sign up" && !isDataSubmitted){
            setIsDataSubmitted(true);
            return;
        }

        login( state==="Sign up" ? "signup" : "login", {
            fullName: fullName,
            email: email,
            password: password,
            bio: bio
        });

        navigate("/");

    }

  return (
    <div className=' min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>

        <img src={assets.logo_big} className=' w-[min(300vw,250px)]' alt="" />

        <form className=" border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg"
        onSubmit={onSubmitHandler}
        >

            <h2 className=' font-medium text-2xl flex justify-between items-center'>
                {state}
                {isDataSubmitted && <img src={assets.arrow_icon} className=' w-5 cursor-pointer' onClick={() => {
                    setIsDataSubmitted(false);
                }} alt="" />}
            </h2>

            {
                state==="Sign up" && !isDataSubmitted &&
                <input type="text"
                className=' p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'placeholder='Full Name'
                required
                value={fullName}
                onChange={(e) => {
                    setFullName(e.target.value);
                }}
                />
            }

            {
                !isDataSubmitted &&
               ( 
                <>
                    <input type="email"
                    className=' p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
                    placeholder='Email Address'
                    required
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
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
                </>
               )
            }

            {
                state==="Sign up" && isDataSubmitted && (
                    <textarea
                    onChange={(e) => {
                        setBio(e.target.value);
                    }}
                    value={bio}
                    rows={4} 
                    required
                    placeholder='provide a short bio...'
                    className=' p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 '
                    ></textarea>
                )
            }

            {
                state !== "Sign up" &&  <span className=' font-medium text-violet-500 cursor-pointer text-sm text-right'
                    onClick={() => {
                    navigate("/forgot-password")
                }}>Forgot Password</span>
            }

            <button
            type='submit'
            className=' py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer
            '
            >
                {state==="Sign up" ? "Create Account" : "Login Now"}
            </button>

            <div className=" flex items-center gap-2 text-sm text-gray-500">

                <input type="checkbox" />

                <p>
                    Agree to the terms of use & privacy policy.
                </p>

            </div>

            <div className="flex flex-col gap-2">
                {
                    state==="Sign up" ? (
                        <p className=' text-sm text-gray-400'>
                            Already have an account? <span className=' font-medium text-violet-500 cursor-pointer'
                            onClick={() => {
                                setState("Login");
                                setIsDataSubmitted(false);
                            }}>Login here</span>
                        </p>
                    ):(
                        <p className=' text-sm text-gray-400'>
                            Create an account <span className=' font-medium text-violet-500 cursor-pointer'
                            onClick={() => {
                                setState("Sign up");
                            }}>Click here</span>
                        </p>
                    )
                }
            </div>

        </form>

    </div>
  )
}

export default Login