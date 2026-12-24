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

/*function MissedGoal()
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
r1.render(<Football isGoal={true}/>)*/

//Using class for list and map

/*class MyList extends React.Component
{
  render()
  {
    const items=["item1","item2","item3"]
    return(
      <div>
        <h1>MyList</h1>
        <ul>
          {items.map((item,index)=>(
            <li>{item}{index}</li>
          ))}
        </ul>
      </div>
    )
  }
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<MyList/>)*/

//React List using Map with props

/*function MyList(props)
{
  const item=props.items;
  return(
      <div>
        <h1>MyList</h1>
        <ul>
          {items.map((item,index)=>(
            <li>{item}<br/>{index}</li>
          ))}
        </ul>
      </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<MyList/>)*/

//Destructuring

/*function Welcome({name,age})
{
  return(
    <div>
      <h1>Hello,{name}</h1>
      <p>Your age is::{age}</p>
    </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Welcome name="azar" age={20}/>)*/

//Destructuring using class

/*class Sample extends React.Component
{
  constructor()
  {
     super();
     this.state={name:"azar",age:28}
  }
  render()
  {
    const {name,age}=this.state;
    return(
      <div>
        <h1>Hello,{name}</h1>
        <p>Your age is::{age}</p>
      </div>
    )
  }
}

const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Sample/>)*/

//Destructuring in Array

/*function Skills()
{
  const skills=["html","css","js","react"]
  const [f1,f2,...f3]=skills;
  return(
    <div>
      <h1>MySkills</h1>
      <p>FirstSkills{f1}</p>
      <p>{f2}</p>
      <p>{f3}</p>
    </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Skills/>)*/

//class component mounting phase

/*class Sample extends React.Component
{
  constructor()
  {
    super();
    this.state={name:"azar",age:20}
    console.log("Constructor Called")
  }
  componentDidMount()
  {
    console.log("ComponentDidMount called")
  }
  render()
  {
    console.log("Render Called")
    return(
      <div>
        <h1>Hello{this.state.name}</h1>
        <p>Your age is{this.state.age}</p>
      </div>
    )
  }
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Sample/>)*/

//class Component updated

/*class Sample extends React.Component
{
  constructor()
  {
    super()
    this.state={count:0}
    console.log("Constructor Called")
  }
  componentDidMount()
  {
    console.log("ComponentDidMount Called")
  }
  componentDidUpdate()
  {
    console.log("ComponentDidUpdated called")
  }
  increment=()=>{
    this.setState({count:this.state.count+1})
  }
  render()
  {
    console.log("Render called")
    return(
      <div>
            <h1>Counter:{this.state.count}</h1>
      <button onClick={this.increment}>Increment</button>
      </div>
      
    )
  }
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Sample/>)*/

//class Component UnMounting

/*class Sample extends React.Component
{
  constructor()
  {
    super()
    this.state={show:true}
  }
  toggle=()=>{
    this.setState({show:!this.state.show})
  }
  render()
  {
    return(
      <div>
        <button onClick={this.toggle}>Toggle</button>
        {this.state.show&&<Child/>}
      </div>
    )
  }
}
class Child extends React.Component
{
  componentWillUnmount()
  {
    alert("Component is Unmouting")
  }
  render()
  {
    return(
      <h1>Hello I am Child Component</h1>
    )
  }
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Sample/>)*/

//useState counterApplication
import { useState } from 'react';
/*const App=()=>{
  const [count,setCount]=useState(0);
  return(
    <div>
      <h1>Couter:{count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
      <button onClick={()=>setCount(count-1)}>Decrement</button>
    </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<App/>)*/

/*function App()
{
  const [showPassword,setShowPassword]=useState();
  return(
    <div>
      <h2>Password Visibility</h2>
      <input type={showPassword?"text":"password"}/>
      <button onClick={()=>setShowPassword(!showPassword)}>{showPassword?"Hide":"show"}</button>
    </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<App/>)*/

//useState example like and dislike button

/*const App=()=>{
  const [likes,setLikes]=useState(0);
  const [dislikes,setDislikes]=useState(0);
  return(
    <div>
      <h1>Likes:{likes}</h1>
      <h1>Dislikes:{dislikes}</h1>
      <button onClick={()=>setLikes(likes+1)}>Like</button>
      <button onClick={()=>setDislikes(dislikes+1)}>Dislike</button>
    </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<App/>)*/

//Shopping cart example using useState

/*const App=()=>{
  const [cartItems,setCartItems]=useState([]);
  const addToCart=(t1)=>{
    setCartItems([...cartItems,t1])
  }
  return(
    <div>
      <h1>Shopping Cart</h1>
      <button onClick={()=>addToCart("Item1")}>Add Item1</button>
      <button onClick={()=>addToCart("Item2")}>Add Item2</button>
      <button onClick={()=>setCartItems([])}>Reset</button>
      <h2>Cart Items:</h2>
      <ul>
        {cartItems.map((t1,index)=>(
          <li key={index}>{t1}</li>
        ))}
      </ul>
    </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<App/>)*/

//useEffect example

import { useEffect } from 'react';

/*const App=()=>{
  const [count,setCount]=useState(0);
  useEffect(()=>{
    document.title=`Count:${count}`
  },[count])
  return(
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
    </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<App/>)*/

//Display Message when the component is mounted using useEffect
/*function App()
{
  useEffect(()=>{
    alert("Welcome to Student Portal")
  },[])
  return(
    <div>
      <h1>Student Portal</h1>
    </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<App/>)*/

//studentname display using useEffect

function App()
{
  const [name,setName]=useState("");
  useEffect(()=>{
    if(name)
    {
      alert(`Welcome ${name}`)
    }
  })
  return(
    <div>
      <h1>Student Name</h1>
      <input type="text"  onChange={(e)=>setName(e.target.value)}/>
    </div>
  )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<App/>)


