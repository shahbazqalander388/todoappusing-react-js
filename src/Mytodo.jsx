import './Mytodo.css';
import { useState } from 'react'


export default function Mytodo() {
    const [task ,settask]=useState("")
    const [tasks, setTasks] = useState([]);
  const Addtask=()=>{
        if(task!==""){
            setTasks(tasks.concat(task))
            setTask("")
        }

    }

  const deleteTask = (i) => {
  let newList = tasks.slice();  
  newList.splice(i, 1);
  setTasks(newList);
};



  return (
    <div className="todo-container">
        <h3>welcome To My ToDo App</h3>
        <input type="text" onChange={(e)=>settask(e.target.value)} />
        <button onClick={Addtask}>Addtask</button>
       <button onClick={deleteTask}>delet task</button>
        
      <ul>
        {tasks.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
      
    </div>
  );}
