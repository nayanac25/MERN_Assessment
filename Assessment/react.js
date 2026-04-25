//ReactJS
//1.
import React, { useState } from "react";

function Parent() {
  const [name, setName] = useState("Nayana");

  return (
    <div>
      <Child name={name} />
    </div>
  );
}

export default Parent;

function Child(props) {
  return <h1>Hello {props.name}</h1>;
}


//2.
import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };
  return (
    <div>
      <h1>Counter</h1>
      <h2>{count}</h2>

      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
};

export default Counter;


//3.
import { useEffect } from "react";

useEffect(() => {

  return () => {

  };
}, []);


//4.
//A controlled component is a form input whose value is controlled by React state
//Whatever you type in the input is stored and managed by React


//5.
import React, { useState } from 'react'

const Form = () => {
    const [data,setData]=useState({
        name:'',
        email:'',
        password:''
    });

    const handleChange = (e) =>{
      setForm({...form, [e.target.name]: e.target.value});
    };
    

    const handleSubmit=(e)=>{
      e.preventDefault();
      console.log(data);
    };
  return (
    <>
    <form action="" onSubmit={()=>{
        handleSubmit();
    }}>

        <input type="text"
        placeholder="enter your name"
        onChange={()=>{
          handleChange()
        }}
         />

         <input type="mail"
         placeholder="enter your e-mail" 
         onChange={()=>{
          handleChange()
        }}
         />

         <input type="password"
         placeholder="enter a password" 
         onChange={()=>{
          handleChange()
        }}
         />
    </form>
    </>
  )
}

export default Form;

//6.
import { useState } from "react";

function Form() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name) {
      alert("Name is required");
    } else {
      alert("Form submitted");
    }
  };

  return (
    <form onSubmit={()=>{
      handleSubmit();
    }}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button type="submit">Submit</button>
    </form>
  );
}


//7.
//Lifting state up - Move state from a child component to a common parent component
// so multiple components can share it


//8.
//when some changes happens in data i.e. when state data gets changed or props 
//then react-component gets re-render


//9. - Difference between useRef and useState

//useRef and useState are only using in functional components
//useState is used to store the data and re-renders component when updated
//useRef is stores data without re-rendering
//useState is used for UI data
//useRef is used for DOM access or values


//10.
import React from "react";

function List() {
  const products = ["Apple", "Banana", "Mango"];

  return (
    <ul>
      {products.map((products, index) => (
        <li key={index}>
          {products}
          </li>
      ))}
    </ul>
  );
}

export default List;








