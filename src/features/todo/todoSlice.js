import {createSlice , nanoid} from '@reduxjs/toolkit';
const initialState={
todo : [
    {id:'1',text:"learn Redux Toolkit"}
]
}
export const todoslice=createSlice({
  name:'todo',
  initialState,
  reducers:{
    addTodo:(state,action)=>{
        const todo={ 
            id:nanoid(),
            text:action.payload
        }
        state.todo.push(todo);
    },
    removeTodo:(state,action)=>{
        state.todo=state.todo.filter(todo=>
            todo.id!==action.payload);
    },
  }
})
export const{addTodo,removeTodo,updateTodo}=todoslice.actions;
export default todoslice.reducer;