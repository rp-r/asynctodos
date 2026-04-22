import { ListGroup } from "react-bootstrap"
import type { Todo } from "../types/Todo.types";
import TodoListItem from "./TodoListItem";
interface TodoListProps
{
onDelete:(todo:Todo) =>void;
onToggle:(todo:Todo)=>void;
todos:Todo[]
}



const  TodoList:React.FC<TodoListProps>=({onDelete , onToggle,todos}) =>
    {
  return (
    <ListGroup className="todolist mb-3">
{

todos.map(todo=>
<TodoListItem key={todo.id} todo={todo} onDelete={onDelete} onToggle={onToggle}/>
)
}
</ListGroup>
  )
}

export default TodoList