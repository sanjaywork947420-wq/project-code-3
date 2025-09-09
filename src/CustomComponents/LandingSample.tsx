import React from 'react'
import { NavBar } from './Form/NavBar'
import { SideBar } from './Form/SideBar'

export default function LandingSample() {
  return (
    <div>
         <div className="div w-[100vw] h-[100vh] bg-red-100 mt-24">
      <NavBar/>
        <SideBar/>
    </div>
     
      
    </div>
  )
}
