import { useState } from "react"
import { Increment } from "./Increment"

const CallBack = () => {
    
    const [counter, setCounter] = useState(0)

    // 2. to solve that problem we can use the hook 'useCallback'
    const incrementFather = (val) => {
        setCounter(counter + val)
    }

    return (
        <div>
            <h1>Counter: {counter}</h1>
            {/* The idea is to pass a function as an argument to increment.jsx*/}
            <Increment increment={incrementFather}/>
        </div>
    )
}

export default CallBack
