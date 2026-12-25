// import React from 'react'
import Header from '../Header/Header'
import { Outlet } from "react-router";
import Footersection from '../Footersection/Footersection'


function SharedLayout() {
  return (
    <>
    <Header/>
    <Outlet/>
    <Footersection/>
      
    </>
  )
}

export default SharedLayout
