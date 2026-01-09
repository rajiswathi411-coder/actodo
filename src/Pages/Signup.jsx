import React from "react"
import { Link } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
const Signup = (props) => {
    const navigate=useNavigate()
    const users=props.users
    const setusers=props.setusers

    const [eusername, setEusername] = useState()
    const [epassword, setEpassword] = useState()

    const handleUInput = (event) => {
        setEusername(event.target.value)
    }

    const handlePInput = (event) => {
        setEpassword(event.target.value)
    }

    const addUser=()=>
    {
        setusers([...users,{username:eusername,password:epassword}])
        navigate("/")
    }
    return (
        <>
            <div className="bg-black p-10">
                <div className="bg-[#EFEFEF] p-10 rounded-md">
                    <h1 className="text-3xl font-medium">Hey Hi</h1>
                    <p>Signup here :)</p>

                    <div className="flex flex-col gap-2 my-2">
                        <input placeholder="username" type="text" className="w-52 border rounded-md p-1 bg-transparent" onChange={handleUInput}/>
                    </div>

                    <div className="flex flex-col gap-2 my-2">
                        <input placeholder="password" type="text" className="w-52 border rounded-md p-1 bg-transparent" onChange={handlePInput}/>
                    </div>

                    <div className="flex flex-col gap-2 my-2">
                        <input placeholder="confirm password " type="text" className="w-52 border rounded-md p-1 bg-transparent" />
            
                        <button className="bg-[#ECA201] w-24 rounded-md p-1" onClick={addUser}>Sign Up</button>
                       </div>

                       <p>Already have an account? <Link to={"/"} className="underline">Login</Link></p>

                </div>
            </div>


        </>

    )
}

export default Signup