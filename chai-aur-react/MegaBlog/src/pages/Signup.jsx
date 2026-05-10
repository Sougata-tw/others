import { memo } from 'react';
import { SignUp as SignUpForm } from '../components/index.js';
const Signup = () => {
  return (
    <div className='py-8'>
      <SignUpForm />
    </div>
  );
};

export default memo(Signup);