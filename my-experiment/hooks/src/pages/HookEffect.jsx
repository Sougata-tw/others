import React, {useEffect, useState} from 'react';
function HookEffect() {
    console.log("Running useEffect");
    
    const [count,setCount]=useState(0);
    useEffect(() => {
        console.log('Run on Every render');
        return () => {
            console.log('Cleanup  every render');
        }
    });
    useEffect(() => {
        console.log('First render in on mount');
        return () => {
            console.log('Cleanup First render');
        }
    },[]);
    return ( 
        <div>
           <h2 className='text-2xl font-bold mb-4'>useEffect Hook</h2>

            <button onClick={() => setCount((count)=>count + 1)}>Increase</button>
            <div className='my-2'>Count: {count}</div>
            <button onClick={() => setCount((count)=>count - 1)}>Decrement</button>
        </div>
     );
}

export default HookEffect;