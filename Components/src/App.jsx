import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
// named export using destructruing
// import { Content } from './Components/content'
import  Content  from './ComponentWs/Content'
 let  AUTHOR="bhavana"
function App() {
  return (
     <div className='App'>
      <h1>  nextComponent</h1>  
      <p>here  FUNTIONAL ,CLASS  etc  COMPONNENT is called from other file called Header by exporting and  by just calling the tag</p> 
    <Header USER={AUTHOR}/>
    <Content/>
    <Footer user="bhavani"/>
    </div>
  )
}
export default App
