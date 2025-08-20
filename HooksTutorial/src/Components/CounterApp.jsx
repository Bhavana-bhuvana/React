import { useState } from "react"

const CounterApp = () => {
// let count=0


let [count,updateCount]=useState(0)
function returnState(){
  let c=100
  console.log(c)
  return c
}
// here why should  we pass reference only not funtion  ? refer readme
// let [sample ,setSample]=useState(returnState)
 let [sample ,setSample]=useState(()=>{ return returnState()})
function handleIncrease(){
  // normal only console
  // count+=1
  // console.log(count)
  // update in ui 
  //  but here to update count 3 time with each tap we put
  //  3 statements but increment happens normally as it doesn't carry old state
  updateCount(count+1)
  // updateCount(count+1)
  // updateCount(count+1)
// manage state to carry old state here it 
// carries old state and update 3 numbers each time using anonymous funtion
// see real time uses for this
// updateCount((prevCount)=>prevCount+1);
// updateCount((prevCount)=>prevCount+1);
// updateCount((prevCount)=>prevCount+1);
}
function handleDecrease(){
  updateCount((prevCount)=> {return prevCount-1});
  updateCount((prevCount)=> {return prevCount-1});
  updateCount((prevCount)=> {return prevCount-1});
  // updateCount(count-1)
  // count-=1
  // console.log(count)
}
  return (
    <div >
    <h1>Counter Application - {count} - {sample}</h1>
    <button onClick={handleIncrease}>Increase</button>
    <button onClick={handleDecrease}>decrease </button>
    </div>
  )
}

export default CounterApp