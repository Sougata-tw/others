import React,{useState, useEffect} from 'react'
import { TodoProvider,TodoContext } from './context/todo'
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import './App.css'

function App() {
  const [todos, setTodos]=useState(JSON.parse(localStorage.getItem("Todos")) || []);
  // const { addTodo, updateTodo, deleteTodo, toggleComplete } = useContext(TodoContext);
  
  const addTodo = (todoMsg) => {
    let newTodo = {
      id: Date.now(),
      title: todoMsg,
      completed: false
    };
    setTodos((todos)=>[...todos, newTodo]);
  };
  const updateTodo = (id,todoMsg) =>{
    setTodos((prev)=>prev.map((todo)=>
      (todo.id === id? {...todo,title:todoMsg} : todo)
    ))
  }
  const deleteTodo = (id)=>{
    setTodos((prev)=>prev.filter((todo)=>todo.id!==id))
  }
  const toggleComplete = (id)=>{
    setTodos((prev)=>prev.map((todo)=>
      (todo.id === id? {...todo,completed:!todo.completed} : todo)
    ))
  }
  useEffect(()=>{
    // if(todos.length){
      localStorage.setItem("Todos",JSON.stringify(todos))
    // }
  },[todos]);
  useEffect(()=>{
    let prevTodos = JSON.parse(localStorage.getItem("Todos"));
    if(prevTodos.length > 0){
      setTodos(prevTodos)
    }
    console.log("prevTodos ",prevTodos.length);
    
  },[]);
  return (
    <TodoProvider value={{todos,addTodo,updateTodo,deleteTodo,toggleComplete}}>
      
       <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm />
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                        {todos.map((todo) => (
                          <div key={todo.id}
                          className='w-full'
                          >
                            <TodoItem todo={todo} />
                          </div>
                        ))}
                    </div>
                </div>
            </div>
    </TodoProvider>
  )
}

export default App
