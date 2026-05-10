
import React,{useEffect,useState} from 'react'
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router-dom';

import './App.css'
import Header from '../src/components/header/Header.jsx';
import Footer from '../src/components/footer/Footer.jsx'
import authService from './appwrite/auth.js';
import { login, logout } from './store/authSlice.js';
function App() {
// console.log("consoling ",import.meta.VITE_APPWRITE_URL);

  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  useEffect(()=>{
    authService.getCurrentUser()
    .then((userData)=>{
      if(userData){
        dispatch(login({userData}))
      }
      else{
        dispatch(logout())
      }
    })
    .finally(()=>setLoading(false))
  },[])
  return !loading?(
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header />
          <Outlet />
        <Footer />
        
      </div>
    </div>
  ):null
}

export default App
