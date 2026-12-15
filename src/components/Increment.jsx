// This component will hold a function
// this function will make the child re-render
export const Increment = ({ increment }) => {
    
    // 1. Here we have a problem, each time we click on the button, it repaints
    console.log("I'm repainting")

    return (
        <>
            <button onClick={() => increment(10)}>+1</button>
        </>
    )
}

