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

/*function Greeting(props){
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
r1.render(<App/>);*/

//class component

/*class Sample extends React.Component{
  render(){
    return(
      <>
          <h1>This is Heading-1</h1>
          <p>This is paragraph</p>
      </>
    )
  }
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Sample/>);*/

//constructor in class component
//The constructor() is a special lifecycle method 
//that runs automatically when a component instance is created
/*class Sample extends React.Component{
  constructor(props){
    super(props);
    this.state={
      name:"John",
      age:30
    }
  }
  render(){
    return(
      <>
          <h1>Hello {this.state.name}, Your age is {this.state.age}</h1>
      </>
    )
  }
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Sample/>);*/


//Counter App using class component
/*class Counter extends React.Component{
  constructor(props){
    super(props);
    this.state={
      count:0
    }
  }
  increment=()=>{
    this.setState({count:this.state.count+1});
  }
  decrement=()=>{
    this.setState({count:this.state.count-1});
  }
  render(){
    return(
      <>
          <h1>Count: {this.state.count}</h1>
          <button onClick={this.increment}>Increment</button>
          <button onClick={this.decrement}>Decrement</button>
      </>
    )
  }
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Counter/>);*/

//changing the state object

/*class Counter extends React.Component
{
  constructor(props)
  {
    super(props);
    this.state={name:"azar",age:39};
    this.handleChange=this.handleChange.bind(this);
  }
  handleChange()
  {
    this.setState({name:"mohamed",age:30})
  }
  render()
  {
    return(
      <div>
        <h1>Name:{this.state.name}</h1>
        <p>Age:{this.state.age}</p>
        <button onClick={this.handleChange}>Change</button>
      </div>
    )
  }
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Counter/>)*/

//React Event

/*function Football()
{
  const shoot=()=>{
    alert("Great Shoot!!!")
  }
  return(
    <div>
      <button onClick={shoot}>Take the Shoot</button>
    </div>
  )
}

const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Football/>)*/

//Event with arguments

/*function Football()
{
  const shoot=(e)=>{
    alert("Great shot!!!"+e)
  }
  return(
    <div>
        <button onClick={()=>shoot("welcome")}>Take the shoot</button>
    </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Football/>)*/

function MissedGoal()
{
  return<h1>MissedGoal</h1>
}
function MadeGoal()
{
  return<h1>MadeGoal</h1>
}
function Football(props)
{
  const isGoal=props.isGoal;
  return(
    <div>
      {isGoal?<MadeGoal/>:<MissedGoal/>}
    </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Football isGoal={true}/>)

