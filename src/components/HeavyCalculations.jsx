import { useState, useMemo } from "react"

export const HeavyCalculations = () => {

    const [listOfNumbers, setListOfNumbers] = useState([2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    const [show, setShow] = useState(true)

    //2. the solution is using the react hook useMemo to memorize the calculation, and only perform a  if the numbers change
    const getCalculation = (listOfNumbers) => useMemo( () => {
        console.log("Calculating")
        // if the list does not change, it keeps the calculation stored
        return listOfNumbers.reduce((a,b) => a*b)
    }, [listOfNumbers]) // if the list of numbers changes, it will perform the calculation again


    const addNumber = () => {
        setListOfNumbers([...listOfNumbers, listOfNumbers[listOfNumbers.length - 1] + 1]) // takes the last element and adds 1
    }

    return (
        <div>
            <h2>Calculation:</h2>
            <p>{getCalculation(listOfNumbers)}</p>
            {/* 1. We don't want to perform the calculation every time we click on the button */}
            <button className="btn-btrn-primary" onClick={() => setShow(!show)}>{show ? "Show" : "Hide"}</button>
            <button className="btn-btrn-primary" onClick={addNumber}>Add</button>
        </div>
    )
}