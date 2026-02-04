import React from "react";
import  { Contextcount,ContextProvider } from "./Context";
import { useContext } from "react";

function Contextapi(){
    const context=useContext(Contextcount);

    return(
      <>
        <h1>Count:{context.count}</h1>
        <button onClick={()=>context.setCount(context.count+1)}>+</button>
        <button onClick={()=>context.setCount(context.count>0?context.count-1:0)}>-</button>
        
        </>
    )
}

export default Contextapi;