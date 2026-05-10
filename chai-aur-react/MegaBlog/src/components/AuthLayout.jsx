import { memo, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
// import authService from '../appwrite/auth';
const AuthLayout = ({children}) => {

    const navigate = useNavigate();
    const authStatus = useSelector(state=>state.auth.status);
    const [loading,setLoading] = useState(true);
    useEffect(()=>{
        console.log("In useEffect ",authStatus);
        
        if(authStatus === false){
            navigate('/login');
        }
        else{
            navigate('/')
        }
        setLoading(false);
    },[authStatus,navigate]);
  return loading?<>Loading...</>:<>{children}</>;
};

export default memo(AuthLayout);