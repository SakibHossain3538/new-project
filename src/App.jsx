import './App.css'
import { useState,useEffect } from 'react';
import {useDispatch} from 'react-redux'
import { login,logout } from './store/authSlice';
import Header from './components/header/Header';
import { Outlet } from 'react-router';
import Footer from './components/footer/Footer';
import Auth_service from './appwrite/Auth_service';

function App() {
 const [loading, setloading] = useState(false);
 const dispatch = useDispatch();

 useEffect(() => {
   AuthService.getCurrentUser()
   .then((userData)=>{
    if(userData){
      dispatch(login({userData}))
    }
    else{
      dispatch(logout())
    }
   }).finally(()=>{
    setloading(false);
   })
 }, [])
 

  return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header />
        <main>
        TODO:  <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  ) : null
}

export default App
