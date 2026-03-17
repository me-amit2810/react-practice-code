import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
// import ReactDOM from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
  return(
    <h2>Amit Kumar</h2>
  )
}
// const ReactElement = {
//   type: "a",
//   props: {
//     href: "https://google.com",
//     target: "_blank",
//   },
//   children: "Click me to visit google",
// };

const AnotherElement =(
  <a href="https://google.com" target='_blank'>Visit Google</a>
)

const ReactElement = React.createElement(
  'a',
  {href:"https://google.com",
    target: '_blank'
  },
  'Click me to visit google'
)

createRoot(document.querySelector('#root')).render(
  <StrictMode>
    <App />
    <MyApp />
    {AnotherElement}
    <br />
    {ReactElement}
    
  </StrictMode>,
)
