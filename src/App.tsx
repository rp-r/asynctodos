import "../src/assets/App.scss"
import React, { useState} from "react";
import { Button, Container, Form, InputGroup, ListGroup } from "react-bootstrap";
import {TodoCounter} from "./components/TodoCounter"
import type {Todo} from "./types/Todo.types"
import TodoListItem from "./components/TodoListItem";
import TodoForm from "./components/TodoForm"
import TodoList from "./components/TodoList";
const intialTodos:Todo[]=[
  { id:1, title:"drink koffee",completed:true},
   { id:2, title:"Make koffee",completed:false},
    { id:3, title:"Water for children ",completed:false},
     { id:4, title:"hello world",completed:false},

];



function App() {

  const [todos,setTodos]=useState<Todo[]>(intialTodos)
 



const handleAdd=(title:string)=>

{

const newId=Math.max(0,...todos.map(i=>i.id))+1;
const newobj:Todo=
{

id:newId,
title,
completed:false
  
}


setTodos([...todos,newobj])



}


const handelDel=(todo:Todo)=>
{


  setTodos( todos.filter(to=>to.id!==todo.id))
 

}

const handleToggle=(todo:Todo)=>
{


todo.completed=!todo.completed;
setTodos([...todos])
 

}

//DERVIED LIST OF COMPLETED AND UNCOMPLERE
const Completedtodos=todos.filter(todo=>todo.completed);
const NotCompletedtodos=todos.filter(todo=>!todo.completed);





  return (
    <>
    <h1>in the name of Allah</h1>
      
    <Container>
   
      <TodoForm  onhandleAdd={handleAdd}/>



     
        
     

  


{todos.length ?
(<>


<h2 className="h5 mb-2"> 🍤 Stuff I have  to do </h2>
<TodoList onDelete={handelDel} onToggle={handleToggle} todos={NotCompletedtodos} />



<h2 className="h5 mb-2"> 🍟Stuff I have  completed </h2>
<TodoList onDelete={handelDel} onToggle={handleToggle} todos={Completedtodos} />

 <TodoCounter 
 completed={Completedtodos.length}
total={todos.length}
/>

</>):(<p> you are not to go todos and think party </p>)}
 
 
  </Container>
    </>
  )
}

export default App
