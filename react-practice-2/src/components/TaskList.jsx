import React from 'react'
export default function TaskList ( { tasks }){
  return (
    <ul>
        {tasks.map((task, index) =>(
            <li key={index}
            style={{
            backgroundColor: task.status === "Completed" ? 'green' : 'lightcoral'}}>
             {task.taskName} {task.status === "Completed" ? "✅" : "❌"}
         </li>
         ))}
         </ul>
  )
}
        
