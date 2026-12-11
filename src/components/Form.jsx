import { useEffect, useRef } from "react"
import useForm from "../hooks/useForm"

const Form = () => {
    
    const focusRef = useRef()

    // This is the initial configuration we give to the hook
    const initialForm = {
        userName: "",
        email: "",
        password: ""
    }
    
    // we pass the initialForm from above as an argument to the hook
    const { formState, onInputChange } = useForm(initialForm)

    // we extract the properties we need from the formState
    const { userName, email, password } = formState
    

    const onSubmit = (event) => {
        event.preventDefault()
        console.log(formState)
    }

    useEffect( () => {
        focusRef.current.focus()
    }, [])

    return (

        // In jsx the input should be closed with  />
        // The for property should be replaced with htmlFor from jsx
        <form onSubmit={onSubmit}>
            <div className="form-group">
                <label htmlFor="username">Username</label>
                <input 
                    type="text"
                    className="form-control"
                    name="userName"
                    placeholder="Enter your username"
                    value={userName}
                    onChange={onInputChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input
                    ref={focusRef}
                    type="email"
                    className="form-control"
                    name="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={onInputChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input 
                    type="password"
                    className="form-control"
                    name="password"
                    placeholder="Password"
                    value={password}
                    onChange={onInputChange}
                />
            </div>

            <button type="submit" className="btn btn-primary">Submit</button>
        </form>
    )
}

export default Form
