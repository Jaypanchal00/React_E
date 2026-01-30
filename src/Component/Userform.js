import React, { useEffect, useState } from 'react'
import axios from "axios"

function Userform({ selectedUser, refresh }) {
    const [cities, setcities] = useState([])
    const [data, setData] = useState({
        name: "",
        city: "",
        Salary: "",
        Mobile: "",
        profile: ""
    })



    useEffect(() => {
        axios.get("http://localhost:5000/cities")
            .then((res) => setcities(res.data))
    }, [])

    useEffect(() => {
        if (selectedUser) {
            setData(selectedUser)
        }
    }, [selectedUser])

    const handleimage = (e) => {
        let file = e.target.files[0]
        let reader = new FileReader()
        reader.onloadend = () => {
            setData({ ...data, profile: reader.result })
        }
        reader.readAsDataURL(file)
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (selectedUser) {
            await axios.put(`http://localhost:5000/users/${selectedUser.id}`, data)
            alert("User Updated")
        } else {
            await axios.post("http://localhost:5000/users", data)
            alert("User is Added")
        }
        setData({
            name: "",
            city: "",
            Salary: "",
            Mobile: "",
            profile: "",
        })
        refresh()

    }
    return (
        <div>
            <h3>Add</h3>
            <br />
            <form onSubmit={handleSubmit}>
                Enter Your Name: <input type="text" name="" id="" placeholder='Enter Your Name:' value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} /><br /> <br />
                select city: <select value={data.city} onChange={(e) => setData({ ...data, city: e.target.value })}>
                    <option>----Select City----</option>
                    {
                        cities.map((c) => (
                            <option key={c.id} value={c.name}>
                                {c.name}

                            </option>
                        ))
                    }
                </select>
                <br />
                <br />
                salary:
                <input type="text" name="" id="" placeholder='Enter A Salary' value={data.Salary} onChange={(e) => setData({ ...data, Salary: e.target.value })} />
                <br /> <br />
                Enter A Number
                <input type="number" name="" id="" placeholder='Enter Your Number' value={data.Mobile} onChange={(e) => setData({ ...data, Mobile: e.target.value })} />
                <br /> <br />
                <br />
                <input type="file" onChange={handleimage} />
                <br />
                {
                    data.profile && (
                        <img src={data.profile} width="80" alt="" />
                    )}
                <br />
                <button>Add</button>
            </form>
        </div>
    )
}
export default Userform