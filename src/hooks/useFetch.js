import { useState, useEffect } from "react"

const useFetch = (url) => {
    
    const [state, setState] = useState({
        data: null,
        isLoading: true,
        errors: null
    })

    const getFetch = async () => {
        
        try {
            const response = await fetch(url)
            const data = await response.json()

            // change the state with the new data
            setState({
                // When the property name and the variable name are the same, you can write it once
                data,
                isLoading: false,
                errors: null
            })

        } catch (error) {
            setState({
                data: null,
                isLoading: false,
                errors: null
            })
        }
    }

    useEffect( () => {
        if (!url) return
        getFetch()
    }, [url]) 

    // we need to destructure the properties that belong to the state
    const { data, isLoading, errors } = state

    return {
        data,
        isLoading,
        errors
    }
}

export default useFetch
