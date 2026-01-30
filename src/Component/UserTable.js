import React from "react"
import axios from "axios"

function UserTable({users,setSelectedUser,refresh}) {
    const deleteUser = async (id)=>{
        if(window.confirm("Delete User?")){
            await axios.delete(`http://localhost:5000/users/${id}`)
            refresh()
        }
    }

  return (
    <div>
      <h3>User List</h3>

      <table border={2}>
        <thead>
            <tr>
                <th>Sr:</th>
                <th>Name::</th>
                <th>City:</th>
                <th>Salary:</th>
                <th>Mobbile:</th>
                <th>Profile:</th>
                <th>Edit:</th>
                <th>Delete:</th>
            </tr>
        </thead>
        <tbody>
            {
                 users.map((u,i)=>(
                    <tr key={u.id}>
                        <td>{i+1}</td>
                        <td>{u.name}</td>
                          <td>{u.city}</td>
                            <td>{u.Salary}</td> 
                             <td>{u.Mobile}</td>
                             <td><img src={u.profile} width={100}/></td>
                               <td>
                                <button onClick={()=>setSelectedUser(u)}>Edit</button>
                             </td>
                             <td>
                                <button onClick={()=>deleteUser(u.id)}>Delete</button>
                             </td>
                    </tr>
                 ))
            }

        </tbody>
      </table>
    </div>
  )
}
export default UserTable