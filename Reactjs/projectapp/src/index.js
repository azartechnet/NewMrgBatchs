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

/*const x=parseInt(prompt("Enter the value of X:"));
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
r1.render(<Sample/>);*/

//switch case

//Login Form

/*const Login=()=>{
  return(
    <>
        <h1>Login Form</h1>
        <form>
            <input type="text" placeholder='Enter Username'/>
            <br/>
            <input type="password" placeholder='Enter Password'/>
            <br/>
            <button>Login</button>
        </form>
      </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Login/>);*/

//function Component

/*function Sample(){
  return(
    <>
        <h1>This is Heading-1</h1>
        <p>This is paragraph</p>
    </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Sample/>);*/

/*function Greeting(){
  const name="John";
  const age=30;
  return(
    <>
        <h1>Hello {name}, Your age is {age}</h1>
    </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Greeting/>);*/

/*function  SimpleButton()
{
  function showMessage()
  {
    alert("Button Clicked");
  }
  return(
    <>
        <button onClick={showMessage}>Click Me</button>
    </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<SimpleButton/>);*/

//function Component with Props

/*function Greeting(props){
  return(
    <>
        <h1>Hello {props.name}, Your age is {props.age}</h1>
    </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Greeting name="John" age={30}/>);*/

//Component in Component

function Greeting(props){
  return(
    <>
        <h1>Hello {props.name}, Your age is {props.age}</h1>
    </>
  )
}
function App(){
  return(
    <>
        <Greeting name="John" age={30}/>
        <Greeting name="Jane" age={25}/>
        <Greeting name="Bob" age={35}/>
    </>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<App/>);


