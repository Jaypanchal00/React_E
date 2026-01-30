import React, { useState } from 'react'
import axios from "axios"
function CityForm({refreshCities}){
    const[city,setcity]=useState("")
    const handleSubmit = async(e)=>{
        e.preventDefault()
        if(!city)
            return alert("Enter a City:")

        await axios.post("http://localhost:5000/cities",{name:city})
        refreshCities()
        alert("City is Added")
        setcity("")
    }
  return (
    <div>
      <h3>Add city:</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" name="" id="" placeholder='Enter A City:' value={city} onChange={(e)=>{setcity(e.target.value)}}/>
        <button>Submit</button>
      </form>
    </div>
  )
}
export default CityForm