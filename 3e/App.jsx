import React, { useState, useEffect } from "react"; 
import axios from "axios"; 
 
function App() { 
  const [users, setUsers] = useState([]); 
  const [error, setError] = useState(""); 
 
  useEffect(() => { 
    axios.get("https://jsonplaceholder.typicode.com/users") 
      .then((response) => { 
        setUsers(response.data); 
      }) 
      .catch((error) => { 
        setError("Unable to fetch user data"); 
        console.error(error); 
      }); 
  }, []); 
 
  return ( 
    <div style={{ padding: "20px" }}> 
      <h2>User Details using Axios</h2> 
 
      {error && <p>{error}</p>} 
 
      <table border="1" cellPadding="10"> 
        <thead> 
          <tr> 
            <th>ID</th> 
            <th>Name</th> 
            <th>Email</th> 
            <th>City</th> 
          </tr> 
        </thead> 
        <tbody> 
          {users.map((user) => ( 
            <tr key={user.id}> 
              <td>{user.id}</td> 
              <td>{user.name}</td> 
              <td>{user.email}</td> 
              <td>{user.address.city}</td> 
            </tr> 
          ))} 
        </tbody> 
      </table> 
    </div> 
  ); 
} 
 
export default App;