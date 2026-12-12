import { useState } from "react"

const getCalculation = (numbersList) => {
    console.log("Calculating")
    return numbersList.reduce((a,b) => a*b)
}

export const HeavyCalculations = () => {
    //2. the solution is using the react hook useMemo to memorize the calculation, and only perform a  if the numbers change

    const [listOfNumbers, setListOfNumbers] = useState([2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    const [show, setShow] = useState(true)


    const addNumber = () => {
        setListOfNumbers([...listOfNumbers, listOfNumbers[listOfNumbers.length - 1] + 1]) // takes the last element and adds 1
    }

    return (
        <div>
            <h2>Calculation:</h2>
            <p>{getCalculation(listOfNumbers)}</p>
            {/* 1. We don't want to perform the calculation every time we click on the button */}
            <button onClick={() => setShow(!show)}>{show ? "Show" : "Hide"}</button>
            <button onClick={addNumber}>Add</button>
        </div>
    )
}