import { memo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {removeTodo} from "../features/todo/todoSlice.js"
const AddTodo = () => {
    const todos = useSelector(state => state.todos);

    const dispatch = useDispatch()

    return (
        <div>
            <h2>AddTodo</h2>
            {todos.length > 0 ? todos.map((todo)=>(
                <li className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded" key={todo.id}>
                    <div className='text-white'>{todo.text}</div>
                    <button>x</button>
                </li>
            )):<div>No Todo found.</div>}
        </div>
    );
};

export default memo(AddTodo);