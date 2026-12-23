import { useReducer } from "react"
import useForm from "../hooks/useForm"

const initialState = [{
    id: new Date().getDate(),
    task: "Explain reducers",
    isDone: false
}]

const taskReducer = (state = initialState, action = {}) => {

    switch (action.type) {

        case '[TASKS] Add Task':
            // copy the old tasks and put the new one at the end
            return [...state, action.payload]
        
        // the payload is whatever extra information the reducer needs to do the job.
        case "[TASKS] End Task":
            return state.map(task => {
                
                if (task.id === action.payload) {
                    return {...task, isDone: !task.isDone}
                }
                // otherwise returns the task untouched
                return task
            })
        
        case "[TASKS] Delete Task":
            // Delete one: keep every task whose id is not the one to delete.
            return state.filter(task => task.id !== action.payload)
        
        case "[TASKS] Delete Tasks":
            return []
        
        default:
            // if the action doesn't match any of above, we return the state without modifications
            return state
    }
}

const TasksList = () => {

    // dispatch is a function that sends an action to be performed to the taskReducer
    const [taskState, dispatch] = useReducer(taskReducer,initialState)

    // Here the form has only one input (the task we want to add ), so it has only one field.
    const {task, formState, onInputChange} = useForm({ task: ''})

    const addTasks = (event) => {
        
        event.preventDefault()

        // is the notebook's task empty? then stop
        if (formState.task == "") return

        const toDo = {
            id: new Date().getTime(),
            task: formState.task,
            isDone: false
        }

        const action = {
            type: "[TASKS] Add Task",
            // the payload is whatever extra information the reducer needs to do the job
            payload: toDo 
        }

        dispatch(action)
    }

    const endTask = ({ id }) => {
        
        const action = {
            type: "[TASKS] End Task",
            payload: id
        }

        console.log(action)

        dispatch(action)
    }


    const deleteTask = ({ id }) => {
        
        const action = {
            type: "[TASKS] Delete Task",
            payload: id 
        }

        dispatch(action) 
    }

    const reset = () => {

        const action = {
            type: "[TASKS] Delete Tasks",
            payload: ""
        }

        dispatch(action)
    }

    
    return (
        <div>
            <h1>Tasks Reducer</h1>
            <form onSubmit={addTasks}>
                <div className="form-group">
                    <input
                        type="text"
                        className="form-control"
                        name="task"
                        placeholder="Enter your task"
                        value={task}
                        onChange={onInputChange}
                    />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
                <button type="button" className="btn btn-danger" onClick={reset}>Reset</button>
            </form>

            <hr/>

            <ul className="list-group">
                {taskState.map(item => {
                    return (
                        <li key={item.id} className="list-group-item d-flex justify-content-between">
                            
                            <span>{item.task}</span>

                            <div>
                                <input
                                    type="checkbox"
                                    value={item.isDone}
                                    onChange={() => endTask(item)}
                                />

                                <button className="btn btn-danger" onClick={() => deleteTask(item)}>Delete</button>
                            </div>

                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default TasksList
