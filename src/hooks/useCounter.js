import { useState } from "react";

export const useCounter = (initialValue = 0) => {

    const [counter, setCounter] = useState(initialValue);

    // if you don't send me a value, it will automatically receive 1
    const increment = (value = 1) => {
        setCounter(counter + value)
    }
    
    // by default we don't allow negative values
    const decrement = (value = 1, allowNegative = false) => {
        
        if (!allowNegative && counter - value < 0) {
            setCounter(0)
            return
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