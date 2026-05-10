import { createSlice, nanoid } from "@reduxjs/toolkit";
const initialState = {
    todos:[{
        id:1,
        text:"Hello World"
    }]
}

export const todoSlice = createSlice({
    name:"Todo",
    initialState,
    reducers:{
        addTodo:(state, action)=>{
            const todo = {
                id:nanoid(),
                text:action.payload
            }
            state.todos.push(todo);
        },
        removeTodo:(state, action)=>{
            let id = action.payload
            state.todos = state.todos.filter((item)=>item.id !== id)
        }
    }
})

export const {addTodo, removeTodo} = todoSlice.actions

export default todoSlice.reducer;