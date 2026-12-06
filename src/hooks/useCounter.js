import { useState } from "react"

export const useCounter = (initialValue = 0) => {
    
    const [counter , setCounter] = useState(0)

    const increment = (value = 1) => {
        setCounter(counter + value)
    }

    // we do not accept negative values in our counter
    const decrement = (value = 1, allowNegative = false) => {

        if (!allowNegative && counter - value < 0) {
            setCounter(0)
            return;
        }

        setCounter(counter - value)
    }

    const reset = () => {
        setCounter(0)
    }

    return {
        counter,
        increment,
        decrement,
        reset
    }
}