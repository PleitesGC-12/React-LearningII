import { useState } from "react"

const getCalculation = (listOfNumbers) => {
    console.log("Calculating")
    return listOfNumbers.reduce( (a,b) => a * b)
}

const HeavyCalculations = () => {
    
    const [listOfNumbers, setListOfNumbers] = useState([2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    const [show, setShow] = useState(true)

    const addNumber = () => {
        setListOfNumbers([...listOfNumbers, listOfNumbers[listOfNumbers.length - 1] + 1])
    }

    return (
        <div>
            <h2>Calculation:</h2>
            <p>{getCalculation(listOfNumbers)}</p>
            <button onClick={() => setShow(!show)}>{show ? "Show" : "Hide"}</button>
            <button onClick={addNumber}>Add</button>
        </div>
    )
}

export default HeavyCalculations
