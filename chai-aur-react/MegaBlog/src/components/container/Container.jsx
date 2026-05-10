import { memo } from 'react';

const Container = ({children}) => {
  return (
    <div className='w-full max-w-7xl mx-auto px-4'>
      <h2>{children}</h2>
    </div>
  );
};

export default memo(Container);