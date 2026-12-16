import { useState } from "react"
import Increment from "./Increment"

const Callback = () => {
    
    // 2. to solve that problem we can use the hook 'useCallback'
    const [counter, setCounter] = useState(0)

    const incrementFather = (val) => {
        setCounter(counter + val)
    }

    return (
        <div>
            <h1>Counter: {counter}</h1>
            {/* We pass the function incrementFather as a prop to the child component */}
            <Increment increment={incrementFather}/>
        </div>
    )
}

export default Callback
