import {ListGroup,Button } from "react-bootstrap";
import type {Todo} from "../../src/types/Todo.types"

interface TodoListItemPros
{
//NOW WE WILL WORK FOR THE FUNCTION FOR DELETE AND TOGGLE 
//onDelete will take the arugment todo and will not return anything

    onDelete:(todo:Todo)=> void,
    onToggle:(todo:Todo)=>void,
    todo:Todo ;
}



 const TodoListItem:React.FC<TodoListItemPros>=({onDelete,   onToggle,todo})=>
    
    {
  return (
    <ListGroup.Item
   className={todo.completed ? "completed":""}>
 <span className="todo-title"> {todo.title}</span>

<Button
  variant="outline-primary" 
  onClick={()=>onToggle(todo)}>Toggle</Button>

<Button 
 variant="outline-danger"
  onClick={()=>onDelete(todo)}>Delete</Button>   
</ListGroup.Item>
  )
}
export default TodoListItem;
