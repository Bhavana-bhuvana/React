# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
Destructuring
// let arr=[1,()=>{}]
// // normal
// console.log(arr[1])
// // o/p 1 function arr()
// // destructure
// // 1 function arr()
// let [a,b]=arr
// console.log(a,b)

--------------------------------------------

function returnState(){
let c=100
console.log(c)
return c
}
let [sample ,setSample]=useState(returnState)
// here why should we pass reference only not funtion ?
because if we pass funtion it will run that everytime after update and it will create memory so if pass the as refernece it will not create a memory and no waste our application will became slow else we can even pass anonymous funtion

let [sample ,setSample]=useState(()=>{returnState()}) // this will not show 100 on screen addd return with that funtion
here eveything is okay but that returned value is not assigned to the sample only if we give return only it will pass the value to sample
use this funtion when we are passing some arguments
conditional rendering :
fetching the components based on the condition or rendering component or contents based on the condition
-------------------------------------------------------
NESTED COMPONENT :callling one component inside another component
-----------------------------------------------------------------------
creating another component inside a   on component :? refer conditional rendering
in this we will not export all the components we will only export only parent component and use remaining components inside parent component.