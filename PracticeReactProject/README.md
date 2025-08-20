# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
_______________________________________________________________________________________________________________
CREATING PROJECTS:
PS C:\Users\hp\OneDrive\Desktop\BHAVANA\React> npm create vite@latest

> npx
> create-vite
│
◇  Project name:
│  Components
│
◇  Package name:
│  components
│
◇  Select a framework:
│  React
│
◇  Select a variant:
│  JavaScript
│
◇  Scaffolding project in C:\Users\hp\OneDrive\Desktop\BHAVANA\React\Components...
│
└  Done. Now run:

  cd Components
  npm install
  npm run dev

PS C:\Users\hp\OneDrive\Desktop\BHAVANA\React> cd Components
PS C:\Users\hp\OneDrive\Desktop\BHAVANA\React\Components>  npm install

added 152 packages, and audited 153 packages in 25s

33 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
PS C:\Users\hp\OneDrive\Desktop\BHAVANA\React\Components> npm run dev

> components@0.0.0 dev
> vite


  VITE v7.0.6  ready in 2218 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
___________________________________________________________________________________________________________________
JSX:javascript xml (writing html inside xml or inside javascript)
we use Fragment for optimising the code or  to reduce the element creation in dom struture like div inside div etc  as it reduces the performance or speed. We use empty tag <> </> or <React.Fragment></React.Fratment>
ERROR: React is not defined for this we should [import React from 'react'] for including react object.property or using destructuring we can import  only fragement  or specific elements from that object from react and use only <fragment> tag.
 for including react object property.
 1. this fragment tag does't have any proprties exept key.[<Fragment key={1}>]
 so by this in dom it will keep under main root element no seperate container . it optimises  the dom when we have moe componats and increses performance .
 __________________________________________________________________________________________________________________
 