# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
________________________________________________________________________________________________________________
COMPONENT:building block  that  shows some content in ui which returns some jsx(html and js),reusable  ex:  [funtion declared once and called multiple times with different inputs ]
 once defined called multiple times in ui .
 State : is a data used in component and sendind state or data btw components is PROPS.
props is default parameter of component that comes from differnet component

 LIFECYCLE METHODS:
 TYPES:
 FUNTIONAL COMPONENT:
 Stateless compnent:to manage state we use external libraries. to mamage state HOOKS is  cretated  in 2019 after this  funtional component is used  
 CLASS COMPONENT:
 Statefull component: here to manage  state class will have some own predifined  properties and methods .to manange data from backend  and storing retriving and sharing  traditionally but after 2019 it's done using hooks at ease;  
 _______________________________________________________________________________________________________________
 SHORTCUTS TO CREATE  COMPONENTS USING REDUX ES7 REFER CONTENT.JSX FOR EXAMPLES
 1.rafce:FUNTIONAL COMPONENT CREATION . [REACT ARROW FUNTION EXPORT]
 2.rafc:[REACT ARROW FUNTION COMPONNET].NAMED EXPORT AND UNAMED EXPORT
 3.rcc:EXPORT DEFAULT CLASS CONTENT EXTENTS COMPONENT.
 // import { Component } from "react".[DESTRUCTURING]
 ______________________________________
 CSS
"npm install styled-components"
comment fro installing styled components for  3rd party library like componenet 
_______________________________________
 EVENT HANDLING:
 function clickSomthing(e){
console.log(e);
  console.log("hello");
  }
  o/p
  object Object]
Content.jsx:20 SyntheticBaseEvent {_reactName: 'onClick', _targetInst: null, type: 'click', nativeEvent: PointerEvent, target: button.sc-hjsuWn.jwLwAV,}: "click"view: Window {window: Window, self: Window, document: document, name: '', location: Location, …}_reactName: "onClick"_targetInst: null[[Prototype]]: Object
Content.jsx:21 hello
console.log(e.target.innerText);

o/p
clickme
Content.jsx:21 hello
________________________________________________________________
function clickSomthing1(user){
      console.log(user)
      user="Rangaswamy"
    console.log(user)
    }
         <NewButton onClick={(e)=>{clickSomthing1("parameterisedfuntion")}}> Dupliacate</NewButton>
  // here in both the funtions it willl work with console but  not in ui
   why meanse we are using funtional component  its statless where data can be mananged on own if its class we would have managed with some own funtion  or property in funtion we have concept called hooks for state managesment.
  for updateing in ui the component should be update or rendered in dom or virtual dom  it can't be updated throught normal veriable  its done with hooks
  __________________________________________________________________________________________________________________

