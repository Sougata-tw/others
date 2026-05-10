import { useState, useCallback, useEffect, useRef } from 'react'


function App() {
  const [length,setLength] = useState(8);
  const [numAllow,setNumAllow] = useState(false);
  const [charAllow,setCharAllow] = useState(false);
  const [password,setPassword] = useState("");

  // useRef hook
  const passwordRef = useRef();

  const generatePassword = useCallback(()=>{
    console.log("In generate password");
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let pass=""
    if(numAllow) str+="1234567890";
    if(charAllow) str+="`~{]}[<>,.?/";
    for (let i = 0; i < length; i++) {
      let index = Math.floor((Math.random()*str.length+1));
      console.log("Index: ",index)
      pass+=str[index];
    }
    setPassword(pass);
  },[length, numAllow, charAllow,setPassword]);

  const handleCopyToClipboard = useCallback(() => {
    window.navigator.clipboard.writeText = password;
    passwordRef?.current?.select();
  },[]);
  useEffect(()=>{
    generatePassword();
  },[length, numAllow, charAllow])

  return (
    <>
      <h1 className='text-4xl text-center text-white'>Password generator</h1>  
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg bg-gray-700'>
        <div className='w-full max-w-md mx-auto rounded-lg p-4 my-8 text-orange-500 flex'>
          <input 
            ref={passwordRef}
            type="text" 
            value={password} 
            placeholder='Password' 
            readOnly 
            className='outline-none w-full py-1 px-3 bg-white' 
          />
          <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 ' onClick={handleCopyToClipboard}>Copy</button>
        </div>  
        <div className='flex text-sm gap-x-2 p-4 my-8'>
          <div className='flex item-center gap-x-1 ' style={{color:"aqua"}}>
            <input 
              type='range'
              min={6}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e)=>setLength(e.target.value)}
            />
            <label>Length : {length} </label>
          </div>
          <div className='flex item-center gap-x-1' style={{color:"aqua"}}>
            <input 
              type="checkbox"
              defaultChecked={charAllow}
              id="charInput"
              onChange={()=>{
                setCharAllow((prev)=>!prev);
              }}
            />
            <label>Charecter</label>
          </div>
          <div className='flex item-center gap-x-1' style={{color:"aqua"}}>
            <input 
              type="checkbox"
              defaultChecked={numAllow}
              id="numInput"
              onChange={()=>{
                setNumAllow((prev)=>!prev);
              }}
            />
            <label>Number</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
