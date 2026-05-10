import { memo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';

import { Logo, Button, Input } from './index.js'
import authService from '../appwrite/auth.js';
import { login } from '../store/authSlice';
const SignUp = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error, setError] = useState();
    const { register, handleSubmit } = useForm();
    const signUp = async (data) => {
        console.log("In signup ", data);
        setError("");
        try {
            const userData = await authService.createAccount(data);
            if (userData) {
                const currentUser = await authService.getCurrentUser();
                if (currentUser) {
                    dispatch(login(currentUser))
                    navigate("/");
                }
            }
        } catch (error) {
            setError(error.message);
        }
    }
    return (
        <div className='flex item-center justify-center w-full'>
            <div className='mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10'>
                <div className='mb-2 flex justify-center'>
                    <span className='inline-block w-full max-w[100px]'>
                        <Logo width="100%" />
                    </span>
                </div>
                <h2>Sign in to your account</h2>
                <p className='mt-2 text-center text-base text-black/60'>
                    Don&apos;t have any account? &nbsp;
                    <Link to='' className='font-medium text-primary transition-all duration-200 hover:underline'>
                        Sign Up
                    </Link>
                </p>
                {error && <p className='text-red-600 mt-8 text-center'>{error}</p>}
                <form onSubmit={handleSubmit(signUp)}className='mt-2'>
                    <div className='space-y-5'>
                        <Input
                            type='text'
                            label="Name : "
                            placeholder='Enter name'
                            {
                                ...register('name',{
                                    required:true
                                })
                            }
                        />
                    </div>
                    <div className='space-y-5'>
                        <Input
                            type='email'
                            label="Email : "
                            placeholder='Enter email'
                            {
                                ...register('email',{
                                    required:true,
                                    validate:{
                                        matchPatern:(value)=>/^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/.test(value)|| 'Email must be valid'
                                    }
                                })
                            }
                        />
                    </div>
                    <div className='space-y-5'>
                        <Input
                            type='password'
                            label="Password : "
                            placeholder='Enter password'
                            {
                                ...register('password',{
                                    required:true
                                })
                            }
                        />
                    </div>
                    <Button type='submit'>Sign Up</Button>
                </form>
            </div>
        </div>
    );
};

export default memo(SignUp);