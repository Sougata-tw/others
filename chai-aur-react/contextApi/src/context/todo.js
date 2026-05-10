import React,{ createContext, useContext } from "react";

export const TodoContext = createContext({
    todos:[{
        id: Date.now(),
        title:"",
        completed:false
    }],
    addTodo: (todoMsg)=>{},
    updateTodo:(id,todoMsg)=>{},
    deleteTodo:(id)=>{},
    toggleComplete:(id)=>{}

});

export const TodoProvider = TodoContext.Provider;

export const useTodo = ()=>{
    return useContext(TodoContext);
}