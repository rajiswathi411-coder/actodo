import React, { useState } from "react"
import TodoItem from "./TodoItem"
const TodoList = (props) => {
    const activityarr = props.activityarr
    const setactivityarr=props.setactivityarr
    
    return (
        <div className="bg-[#BDB4EA]  rounded-md p-2 flex-grow">
            <h1 className="text-2xl font-medium">Today's Activity</h1>
            {
                activityarr.map(function(item, index) {
    return<TodoItem id={item.id} activity={item.activity} index={index} activityarr={activityarr} setactivityarr={setactivityarr}/>
                

})
            }
        </div>
    )
}
export default TodoList