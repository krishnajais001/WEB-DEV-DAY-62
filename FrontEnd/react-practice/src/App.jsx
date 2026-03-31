import { useState } from 'react'
import './App.css'

function App() { 
// const[fristName,setFristName]=useState('');
// const[lastName,setlastName]=useState('');

// console.log(fristName);
// console.log(fristName);
// function fristNameHandler(event){
//   // console.log("Printing First Name")
//   // console.log(event.target.value);
//   // console.log(event.target)
//   setFristName(event.target.value);
  

// }

// function lastNameHandler(event){
// // console.log("Printing Last Name")
// //  console.log(event.target.value);
// // console.log(event.target)
// setlastName(event.target.value);
// }

const [formData ,setFormData] = useState({firstName:"",lastName:""});
console.log(formData.firstName)

function changeHandler(event){
  setFormData(prevFormData=>{
    return{
      ...prevFormData,
      [event.target.name]:event.target.value
    }
  })
}
console.log(formData)

  return (
    <div>

    <input type="text " placeholder='First Name'  onChange={changeHandler} name='firstName'/>
    <br /> <br />
    <input type="text " placeholder='Last Name'  onChange={changeHandler} name='lastName'/>
     <br /> <br />
    <input type="email " placeholder='Email'  onChange={changeHandler} name='email'/>


    </div> 
   
  )
}

export default App
