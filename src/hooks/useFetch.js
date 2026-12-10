import { useState, useEffect } from "react"

// We receive the url from the component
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
            
            // The state now holds the data fetched by the API
            setState({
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
    
    const { data, isLoading, errors } = state
    
    return {
        data,
        isLoading,
        errors
    }
}

export default useFetch
