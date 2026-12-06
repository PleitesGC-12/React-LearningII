import { useCounter } from "../hooks/useCounter"

const Counter = () => {
    
    const { counter, increment, decrement, reset } = useCounter(0)

    return (
        <div>
            <h1>Counter: {counter}</h1>
            <button className="btn btn-primary"onClick={ () => increment(1)}>+1</button>
            <button className="btn btn-danger"onClick={ () => reset()}>Reset</button>
            {/* In this case false means we don't allow negatives */}
            <button className="btn btn-primary"onClick={ () => decrement(1, false)}> -1 </button>
        </div>
  )
}

export default Counter
