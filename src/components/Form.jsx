import { useState } from "react"

const Form = () => {

    const [formState, setFormState] = useState({
        userName: "Gerardo Pleites",
        email: "gerardo@gmail.com",
        password: "123456"
    })
    
    // deestructuring: take these properties out of the object and make variables with the same names
    const { userName, email, password } = formState

    const onInputChange = ({target}) => {
        
        // from the target we only want to access the name and the value
        const { name, value} = target

        // we copy the original object and overrides the key that appears twice
        setFormState({
            ...formState,
            [name]: value
        })

    }

    const onSubmit = (event) => {
        event.preventDefault()
        console.log(formState)
    }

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
