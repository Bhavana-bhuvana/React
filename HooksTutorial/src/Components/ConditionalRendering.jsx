import styled from 'styled-components';
import { useState } from 'react';

const ConditionalRendering = () => {
    let [count,updateCount]=useState(0)
    const [data,setData]=useState("Success")
    let message;
    let remainingclick;
    const Button=styled.button
`
width:150px;
heigth:50px;
background-color:blue;
color:white;
`

    function handleIncrease(){

updateCount((prevCount)=>prevCount+1);
    }
    function resetCount(){
updateCount((prevCount)=> { return prevCount=0});
    }
    if(count < 10 ){
        message=(
            <div>
                <h3> you clicked {count} times</h3>
                <p> still{ remainingclick}  more times to reach the 10 % discount </p>
            </div>
        )
    }
    else if(count ==10 ){
         message=(
            <div>
                <h3> you clicked {count} times</h3>
                <p>  you unloacked  10 % discount  </p>
            </div>
        )

    }
     else if(count < 20 ){
         message=(
            <div>
                <h3> you clicked {count} times</h3>
                <p>you're on the way to get more rewards! keep clicking fro 20 % discount</p>
            </div>
        )

    } 
    else  {
         message=(
            <div>
                <h3> you clicked {count} times</h3>
                <p> you've reached a top reward ! you're a click master</p>
            </div>
        )
    }
     let displayComp=()=>{
        switch(data){
            case "Loading": return <LoadingComp/>
            break
            case "Success": return <SuccessComp/>
            break
            case "Error": return <ErrorComp/>
            break

        }
     }
  return (
    <div>
        <h1>conditionalrendering</h1>
        <h1>Click to unloak rewards   🎉🎊🥳</h1>
        <Button onClick={handleIncrease}>Clickme</Button>
        {message}
        {count >= 30 &&   resetCount() } 
        {/* {count >=10 ? (<p> you unlocked a {count} % discount </p>):(<p> click 10 times to unlock 10 % discount</p>)*/}
       { displayComp()}
        </div>
  );
};

export default ConditionalRendering;

function LoadingComp(){
    return(
        <h6>Loading-----😒</h6>
    )

}
function SuccessComp(){
    return(
        <h6>Success------😁</h6>
    )

}
function ErrorComp(){
    return(
        <h6>Error----☹️😭</h6>
    )

}
