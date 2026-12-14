import React from "react";
import { Outlet } from "react-router-dom";
export function Header (){
    return (
        <>
        <h1 className="text-5xl">Hiii</h1>
         <Outlet />
        </>
    )
}