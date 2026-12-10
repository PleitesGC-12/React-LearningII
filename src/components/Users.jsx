import useFetch from "../hooks/useFetch"

const Users = () => {
  
  // we pass the url as the argument to the hook
  const { data, isLoading, errors } = useFetch('https://jsonplaceholder.typicode.com/users')


  return (
    <>
    <h1>Users List</h1>
    {isLoading 
      ? <h4>Loading...</h4>
      : errors
        ? <p>An error ocurred: {errors}</p>
        : <table className="table table-dark">
        
          <thead>
            <tr>
              <th scope="col">id</th>
              <th scope="col">name</th>
              <th scope="col">email</th>
              <th scope="col">website</th>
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
