import React from "react";
import { Outlet } from "react-router-dom";

export default function Layout(){
    return (
        <>
        <h1>Layout stuffs</h1>
        <Outlet />
        </>
    )
}