import useFetch from "../hooks/useFetch"

const Users = () => {
    const { data, isLoading, errors } = useFetch("https://jsonplaceholder.typicode.com/users")
    
    return (
        <>
            <h1>Users List</h1>
            {isLoading
                ? <h4>Loading...</h4>
                : errors
                    ? <p>An error ocurred: {errors}</p>
                    : <table className="table">
                        <thead>
                            <tr>
                                <th scope="col">id</th>
                                <th scope="col">Name</th>
                                <th scope="col">Email</th>
                                <th scope="col">Website</th>
                            </tr>
                        </thead>
                
                        <tbody>
                            {data.map(user => {
                                return (
                                    <tr key={user.id}>
                                        <th scope="row">{user.id}</th>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>{user.website}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
            }
        </>
    )
}

export default Users
