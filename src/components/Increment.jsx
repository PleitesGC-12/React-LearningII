import React from "react"

// this function is the child component
// only re-render this component if its props changed
const Increment = React.memo(({ increment }) => {

    // 1. Here we have a problem, each time we click on the button, it repaints
    console.log("I'm repainting")

    return (
        <div>
            <button onClick={() => increment(10)}>+10</button>
        </div>
    )
}
)

export default Increment
