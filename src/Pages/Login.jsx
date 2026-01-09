import React from "react"
import {use,useState } from "react"
import { Link } from "react-router-dom"
import {useNavigate} from "react-router-dom"

const Login = (props) => {
    const navigate= useNavigate()
    const [eusername, setEusername] = useState()
    const [epassword, setEpassword] = useState()
    const [ruser, setRuser] = useState(true)
    const users=props.users

   
    const checkuser = () => {

    let userfound=false

        users.forEach(function (item) {
            if (item.username === eusername && item.password === epassword) {
                console.log("Login Successful")
                userfound=true
                navigate("/Landing",{state:{user:eusername}})
            }
        })

        if(userfound===false)
        {
            console.log("login failed")
            setRuser(false)
            
        }
    }

    const handleUInput = (event) => {
        setEusername(event.target.value)
    }

    const handlePInput = (event) => {
        setEpassword(event.target.value)
    }

    return (
        <>
            <div className="bg-black p-10">
                <div className="bg-[#EFEFEF] p-10 rounded-md">
                    <h1 className="text-3xl font-medium">Hey Hi</h1>
                    {ruser ? <p>I help you manage your activities after you login :)</p> : <p className="text-red-500">Please Sign Up Before you Login!!</p>}


                    <div className="flex flex-col gap-2 my-2">
                        <input placeholder="username" type="text" className="w-52 border rounded-md p-1 bg-transparent" onChange={handleUInput} />
                    </div>

                    <div className="flex flex-col gap-2 my-2">
                        <input placeholder="password" type="text" className="w-52 border rounded-md p-1 bg-transparent" onChange={handlePInput} />
                    </div>
                    <button className="bg-[#8272DA] w-24 rounded-md p-1" onClick={checkuser}>Login</button>

                    <p>Don't have an account? <Link to={"/Signup"} className="underline">Sign up</Link></p>

                </div>
            </div>


        </>
    )
}

export default Login 