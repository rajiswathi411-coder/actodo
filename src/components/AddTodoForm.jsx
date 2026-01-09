import React, { useState } from "react"
import { act } from "react"
const AddTodoForm = (props) => {
    const activityarr= props.activityarr
    const setactivityarr=props.setactivityarr

    const [newactivity,setNewactivity] = useState("")

    const handleChange=(event)=>
    {
       setNewactivity(event.target.value)
    }
function addActivity()
{
    setactivityarr([...activityarr,{id:activityarr.length+1,activity:newactivity}])
    setNewactivity("")
}

    return (
        <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-medium">Manage Activities</h1>
            <div>
                <input type="text" value={newactivity}  onChange={handleChange} placeholder="Next Activity?" className="border  bg-transparent p-1" />
                <button className="bg-black text-white border  p-1 " onClick={addActivity}>Add</button>
            </div>

        </div>
    )
}
export default AddTodoForm