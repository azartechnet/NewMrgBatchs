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

/*const Sample=()=>{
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
r1.render(<Sample/>);*/

//Conditional Rendering

/*const x=parseInt(prompt("Enter the value of X:"));
let text="";
if(x>50){
  text="X is greater than 50"
}
else{
  text="X is less than 50"
}
const Sample=()=>{
  return(
    <>
        <h1>{text}</h1>
    </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Sample/>);*/

//Conditional Rendering using Ternary Operator

/*const x=parseInt(prompt("Enter the value of X:"));
const Sample=()=>{
  return(
    <>

        <h1>{x>50?"X is greater than 50":"X is less than 50"}</h1>
    </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Sample/>);*/

//Conditional Rendering using Logical Operator

/*const x=parseInt(prompt("Enter the value of X:"));
const Sample=()=>{
  return(
    <>
        <h1>{x>50 && "X is greater than 50"}</h1>
        <h1>{x<50 && "X is less than 50"}</h1>
    </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Sample/>);*/

//Conditional Rendering using Else if ladder

const x=parseInt(prompt("Enter the value of X:"));
if(x>50){
  text="X is greater than 50"
}
else if(x<50){
  text="X is less than 50"
}
else{
  text="X is equal to 50"
}
const Sample=()=>{
  return(
    <>
        <h1>{text}</h1>
    </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Sample/>);

//switch case