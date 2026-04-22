import { InputGroup,Form,Button } from "react-bootstrap"
import { useState } from "react";

interface TodoFormProps
{
onhandleAdd:(title:string)=>void;

}

const TodoForm:React.FC<TodoFormProps>=({onhandleAdd})=>
{
  const [input,setInput]=useState("");

  const trimmedinput=input.trim();


  const handleSubmit=(e:React.SubmitEvent)=>
  
  {
  e.preventDefault();

  /*
  const newId=Math.max(0,...todos.map(i=>i.id))+1;
  const newobj:Todo=
  {
  
  id:newId,
  title:trimmedinput,
  completed:false
    
  }
  
  
  setTodos([...todos,newobj])
  */
onhandleAdd(trimmedinput) 
  
  setInput("");
  }

    return(

        <Form onSubmit={handleSubmit} className="mb-3">
        <InputGroup >
        <Form.Control
        aria-label="New todos"
        value={input}
        onChange={(e)=>setInput(e.target.value)}
        required
            
               
        />

    
        <Button 
        disabled={input.trim().length<3}
        variant="success" type="submit"> Add</Button>
        </InputGroup>

   {
        trimmedinput.length>0 && trimmedinput.length<3 &&<Form.Text className="text-danger text-small">It is too short  </Form.Text>  
        }
        

        </Form>
    )
}


export default TodoForm;