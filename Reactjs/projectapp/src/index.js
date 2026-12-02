import React from 'react';
import ReactDOM from 'react-dom/client';

/*const App=()=>{
  return(
    <>
         <h1>This is Heading-1</h1>
         <p>This is paragraph</p>
    </> 
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<App/>);*/

//Dynamic Readering

/*const Sample=()=>{
  return(
    <>
          <h1>This is Heading-1</h1>
          <p>This is paragraph</p>
          <h2>This is Heading-2</h2>
          <p>This is paragraph</p>
          <p>Todays Date is::{new Date().toLocaleDateString()}</p>
          <p>Todays Time is::{new Date().toLocaleTimeString()}</p>
    </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Sample/>);*/

//list Rendering

const Sample=()=>{
  return(
    <>
        <ul>
          <li>Item-1</li>
          <li>Item-2</li>
          <li>Item-3</li>
          <li>Item-4</li>
        </ul>
        <ol>
          <li>Item-1</li>
          <li>Item-2</li>
          <li>Item-3</li>
          <li>Item-4</li>
        </ol>
    </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Sample/>);