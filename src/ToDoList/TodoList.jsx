import { useState } from "react";
import './TodoList.css'


function TodoList() {


    const [todos, setTodos] = useState([])
    const [title, setTitle] = useState('')
    const [task, setTask] = useState('')

    function handleAddTodo() {

        if (title.trim() !== "" && task.trim() !== "") {
            const newTask = {title, task}

            setTodos(t => [...t, newTask])

            setTitle('')
            setTask('')
        } else {
            alert('Please fill all the inputs')
        }
    }

    function handleDeleteTask(index) {
        setTodos(t => t.filter((_, i) => i !== index))
    }

    function handleTitle(e) {
        setTitle(e.target.value)
    }

    function handleTask(e) {
        setTask(e.target.value)
    }


    return (
        <div>
            <h1>To-Do-List</h1>

            <div className="input-container">
                
                <input id="title" type="text" onChange={handleTitle}
                    value={title} placeholder="Enter a title" />

                <textarea name="todo-text" id="todo-text" onChange={handleTask} 
                    value={task} placeholder="Enter a task..." rows={8}></textarea>
                

                <button onClick={handleAddTodo}>Submit</button>
            </div>

            <div>
                {todos.map((todo, index) => {
                   return <div key={index} className="todo-container">
                        <h3>{todo.title}</h3>
                        <p>{todo.task}</p>
                        <svg id="delete" onClick={() => handleDeleteTask(index)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </div>
                })}
            </div>
        </div>
    )
}

export default TodoList;