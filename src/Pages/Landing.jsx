import React from "react"
import Header from "../components/Header"
import Card from "../components/Card"
import TodoContainer from "../components/TodoContainer"
import { useLocation } from "react-router-dom"
const Landing = ()=>
{
    const data = useLocation()
    return(<>
    <div className="bg-black p-16">
      <div className="bg-[#EFEFEF] p-10 border rounded-md " >
        {/*Header*/}
        <Header username={data.state.user}/>
        <div className="flex justify-between gap-6 my-5 flex-wrap">
          {/*Card*/}
          <Card bgcolor="#8272DA" title={"23"} subtitle={"Chennai"} />
          <Card bgcolor="#FD6663" title={"January"} subtitle={"13:04:46"} />
          <Card bgcolor="#FCA201" title={"Built Using"} subtitle={"React"} />
        </div>
        {/*TodoContainer*/}
        <TodoContainer/>


      </div>
    </div>

    </>)
}

export default Landing