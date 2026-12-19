const initialState = [{
  id: 1,
  tasks: "Explain Reducers",
  isDone: false
}]

const newTask = {
    id: 2, 
    task: "Explain useReducer",
    isDone: false
}

// this an action, comprised of a payload and a type
const addTask = {
    type: '[TASKS] Add Task',
    //what it's going to be implemented on the initial state to return a modified state
    payload: newTask
}

// The reducer centralizes all the business logic to perfom task operations
const taskReducer = (state = initialState, action = {}) => {
    
    if (action.type === "[TASKS] Add Task") {
        return [...state, action.payload]
    }

    // if the action is not the same as above, we return the state without modifications
    return state
}


console.log(taskReducer(initialState, addTask))


const TasksList = () => {
    
    return (
        <div>
            <h1>Tasks List</h1>
        </div>
    )
}

export default TasksList
