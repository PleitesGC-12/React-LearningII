// This component will hold a function
// this function will make the child re-render
import React from "react"

// only re-render this component if its props changed
export const Increment = React.memo(({ increment }) => {
    
    // 1. Here we have a problem, each time we click on the button, it repaints
    console.log("I'm repainting")

    return (
        <>
            <button onClick={() => increment(10)}>+10</button>
        </>
    )
}
)

