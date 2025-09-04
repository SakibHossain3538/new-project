 import React from 'react'
 import { useDispatch } from 'react-redux'
 import { logout } from '../../store/authSlice'
 import authService from '../../appwrite/Auth_service'  
 function LogOutBtn() {
    const dispatch = useDispatch(); 
    const handleLogout = () => {
        authService.logout().then(() => {dispatch(logout())})
    }
   return (
     <button className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full' 
     onClick={handleLogout}>Logout</button>
   )
 }
 
 export default LogOutBtn