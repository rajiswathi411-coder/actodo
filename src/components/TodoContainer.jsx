import React from "react"
import { useState } from "react"
import AddTodoForm from "./AddTodoForm"
import TodoList from "./TodoList"
const TodoContainer = () => {


    const [activityarr, setactivityarr] = useState([
        {
            id: 1,
            activity: "Go for a walk"
        },

        {
            id: 2,
            activity: "Have Breakfast"

        },

        {
            id: 3,
            activity: "Take a shower"
        }


    ])
    return (
        <div>
            <div className="flex gap-5 flex-wrap">
                <AddTodoForm activityarr={activityarr} setactivityarr={setactivityarr}/>
                <TodoList activityarr={activityarr} setactivityarr={setactivityarr}/>

            </div>
        </div>
    )
}
export default TodoContainer