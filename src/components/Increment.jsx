
// this function is the child component
const Increment = ({ increment }) => {

    // 1. Here we have a problem, each time we click on the button, it repaints
    console.log("I'm repainting")

    return (
        <div>
            <button onClick={() => increment(10)}>+10</button>
        </div>
    )
}

export default Increment
