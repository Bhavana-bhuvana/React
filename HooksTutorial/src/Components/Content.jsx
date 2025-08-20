//rafce:
import React from 'react'
import  styled from 'styled-components'
import CounterApp from './CounterApp'

let Button=styled.button
    `
  background-color:blue;
  color:white;
  width:100px;
  heigth:50px;
    `
    // extending style component 
    let NewButton=styled(Button)
    `
    box-shadow:10px 10px 10px  white;
     background-color:red;
    `
    
    let user ="bhavana"
    // DEFAULT FUNCTION
function clickSomthing(){
  console.log("hello")
  }
  
  // event funtion 
  function clickSomthing2(e){
console.log(e.target.inner);
  console.log("hello");  
  user="Murugesan"
        console.log(user)

  }
  // PARAMETERISED FUNCTION
  function clickSomthing1(user){
      console.log(user)
      user="Rangaswamy"
    console.log(user)
    }
const Content = () => {
    // style object for reuseing V
    let headingStyle={
        backgroundColor:"red",
        color:"white",
       boxShadow:"10px 10px 5px black"
    }   
  return (

    <main>
     <h1 style={headingStyle} > Main content   with cssfuntional component created bey shortcut   from redux rs 7</h1>
     <Button onClick={clickSomthing2}> clickme</Button>
     <br/>
     {/* WHY WE SHOULD USE ANANOMUS FUNTIONS COMPULSORY FOR CALLLING PARAMETRTRISED FUNCTION FOR EEVENT HANDLING  */}
     {/* WHT IS DEFALT EVENT THAT IS PASSED IN FUNTION */}
     <NewButton onClick={(e)=>{clickSomthing1("parameterisedfuntion")}}> Dupliacate</NewButton>
   <CounterApp/>

</main>
  
  )
}

export default Content
// rafc
// import React from 'react'

// export const Content = () => {
//   return (
//     <div>Content</div>
//   )
// }
// rcc
// import React, { Component } from 'react'
// let user={id:1, compo:"Class"}
// let {id,compo}=user
// export default class 
// content extends Component {
    
//   render() {
//     return (
//       <div>content class created using  shortcut of redux rs 7</div>
//     )
//   }
// }

