import { memo } from 'react';

const Button = ({title,className='',type='button',bgColor='bg-blue-600',textColor='text-white', ...props}) => {
  return <Button className={`${className} ${bgColor} ${textColor}`} type={type} {...props}>
    {title}
  </Button>;
};

export default memo(Button);