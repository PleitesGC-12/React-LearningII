import { useState, useCallback } from "react"
import Increment from "./Increment"

const Callback = () => {
    
    const [counter, setCounter] = useState(0)
    
    // 2. to solve that problem we can use the hook 'useCallback'
     // we can read it like this: save the function itself and return the same one on every render, unless a dependency changes.
    const incrementFather = useCallback( (val) => {
        // we are memorizing the internal reference of counter stored in setCounter
        setCounter( (count) => count + val)
    }, [])

    return (
        <div>
            <h1>Counter: {counter}</h1>
            {/* The idea is to pass a function as an argument to increment.jsx*/}
            <Increment increment={incrementFather}/>
        </div>
    )
}

export default Callback
