import React, { useContext } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Home from './pages/Home'
import Login from './pages/Login'
import Profile from './pages/Profile'
import { Toaster } from 'react-hot-toast'
import { AuthContext } from '../context/AuthContext'
import ChangePassword from './pages/ChangePassword'
import ForgotPassword from './pages/ForgotPassword'

const App = () => {

  const {authUser} = useContext(AuthContext);

  return (
    <div className=' bg-[url("/bgImage.svg")] bg-contain'>

      <Toaster />

      <Routes>
        <Route path="/" element={ authUser ? <Home /> : <Navigate to="/login" /> } />
        <Route path="/login" element={ !authUser ? <Login /> : <Navigate to="/"/> } />
        <Route path="/profile" element={ authUser ? <Profile/> : <Navigate to="/"/>} />
        <Route path="/change-password" element={ authUser ? <ChangePassword/> : <Navigate to="/"/>} />
        <Route path='/forgot-password'element={<ForgotPassword/>}/>
      </Routes>
    </div>
  )
}

export default App