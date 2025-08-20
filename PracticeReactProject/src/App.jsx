import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// importing react for fragment default export
import React from 'react'
// Destucturing for only importing fragment
import { Fragment } from 'react'

import './App.css'

   let  AUTHOR="bhavana"
 let isloggedin= true;
//  funtion component
function App() {
  return (
    //  js has class  and html has class attribut so jsx has classname attribut for avoiding conflict
    // in jsx we cal attribute as property or props
    <div className='App'>
     {/* this tag has only one property called key. */}
       <Fragment key={1}>
      {/* style is added inside curly brases and again inside object and attributes in camlin case in jsx  */}
    <h1>React js</h1>
    <label htmlFor="user">USERNAME  </label>
    <input  id ="user" type="text" />
    <p>({AUTHOR})  accessed through javascript expression throught flower braces</p>
      {/* conditional Rendering  */}
   {isloggedin && <p> welcome to our website this is conditional rendering</p>}
       </Fragment> 
       </div>
    
  )
}
export default App
