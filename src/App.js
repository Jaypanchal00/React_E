import React, { useEffect, useState } from 'react'
import axios from "axios"
import CityForm from './Component/CityForm'
import Userform from './Component/Userform'
import UserTable from './Component/UserTable'
function App() {
  const [users, setusers] = useState([])
  const [cities, setcities] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)

  const loadCities = () => {
    axios.get("http://localhost:5000/cities")
      .then((res) => {
        setcities(res.data)
      })
  }

  const loadusers = ()=>{
    axios.get("http://localhost:5000/users")
    .then((res)=>{
      setusers(res.data)
    })
  }
  useEffect(()=>{
    loadCities()
    loadusers()
  },[])
  return (
    <div>
      <h1>Crud Prcatical</h1>
      <CityForm refreshCities={loadCities}/>
      <Userform selectedUser={selectedUser} refresh={loadusers} cities={cities}/>
      <UserTable users={users} setSelectedUser={setSelectedUser} refresh={loadusers}/>

    </div>
  )
}
export default App