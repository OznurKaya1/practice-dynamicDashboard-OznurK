import React from 'react'
import DynamicGreeting from './DynamicGreeting'
import ConditionalContent from './ConditionalContent'
import TaskList from './TaskList'
import CurrentDate from './CurrentDate';

export default function DynamicDashboard() {
    const userName = "Oznur";
    const isPremium = true;
    const tasks = [
        { taskName: "Shopping", status: "Completed" },
        { taskName: "Cleaning", status: "Not Completed" },
        { taskName: "Studying", status: "Completed" },
        { taskName: "Doing Laundry", status: "Not Completed" }
    ]
    const completedTask = tasks.filter(task =>task.status === "Completed").length;
    const notCompleted = tasks.filter(task =>task.status !== "Completed").length;
    return (
        <div>
            <CurrentDate></CurrentDate>
            <DynamicGreeting userName={ userName}/>
            <ConditionalContent isPremium = {isPremium}/>
            <TaskList tasks={tasks}/>
            <p>Completed tasks: {completedTask} </p>
            <p>Incompleted tasks {notCompleted}</p>
        </div>
    )
}