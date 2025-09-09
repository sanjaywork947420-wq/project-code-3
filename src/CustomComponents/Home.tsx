import React from 'react'
import { Button } from "@/components/ui/button"
import Button1 from './Button1'
import SmallForm from './Form/SmallForm'

  import LoginForm from './Form/LoginForm'
import { SideBar } from './Form/SideBar'
import { NavBar } from './Form/NavBar'
export default function Home() {
  function onclick(){
   
  }
 
  return (
    <div>
      <div className="flex  min-h-svh flex-col items-center justify-center home">
      {/* <Button1 onClick1={onclick}></Button1> */}

      <LoginForm/><br />

{/* <SmallForm/> */}

   
    </div>
    </div>
  )
}
