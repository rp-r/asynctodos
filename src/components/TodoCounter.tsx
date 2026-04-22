interface TodoCounterProps
{
completed: number,
total:number
}

 export const TodoCounter:React.FC<TodoCounterProps> = ({completed,total}) => {
  return (
    <div> <p className="text-muted">
  {completed} of {total} {total===1? "todo":"todos"} are completed
 </p>
    </div>
  )
}

export default TodoCounter
