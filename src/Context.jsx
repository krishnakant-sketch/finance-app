import { ThemeContext } from "@emotion/react";
import React from "react";
import { createContext } from "react";
import { useState } from "react";
import Contextapi from "./Contextapi";
import { Children } from "react";

export const Contextcount=createContext(null)

export const ContextProvider=({children})=>{
    const [count,setCount]= useState(0)
    return(
        <Contextcount.Provider value={{count,setCount}}>
            {children}
        </Contextcount.Provider>
    )
}