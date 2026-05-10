import React,{ useState, useRef } from 'react'
import type { JSX } from 'react'
import './App.css'
import { Virtuoso } from 'react-virtuoso'
import type {VituosoHandler} from 'react-virtuoso';
import CreateUser from './helper/User.ts'
import type { User } from './helper/User.ts'
// import { log } from 'console';

function App() {
  const [allUsers, setAllUsers] = useState<User[]>(CreateUser());
  const virtuosoRef = useRef<VituosoHandler>(null);
  const handleCLick = ()=>{
    let random = Math.floor(Math.random() * allUsers.length);
    window.console.log("Random ",random);
    virtuosoRef.current?.scrollToIndex({
      index: random,
      align:"center",
      behavior:"smooth"
    });
  }
  return (
    <div>
    {/* <h1 className="text-3xl font-bold underline m-4">User List</h1> */}
    <button className="m-4 p-2 bg-blue-700 hover:bg-blue-800 text-white rounded cursor-pointer" onClick={handleCLick}>Reload Users</button>

    <Virtuoso
      ref={virtuosoRef}
      style={{height:"100vh", width:"100vw"}}
      data={allUsers}
      itemContent={(_,user)=>{
        return <UserCard user={user} />
      }}
      />
   </div>   
  )
}

export default App;

const UserCard = ({user}: {user: User}):JSX.Element=>{
  return (
    <div key={user.id} className="user-card m-4 bg-gray-100 p-4 rounded shadow w-full" id={user.id.toString()}>
      <div>ID: {user.id}</div>
      <div>Name: {user.name}</div>
    </div>
  )
}