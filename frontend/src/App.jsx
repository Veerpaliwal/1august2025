//1. import area
import { useState } from 'react';
import './App.css'

// import { nameimport1, nameimport2, nameimport3, } from 'some lib/loction'
import {Button, TextField } from "@mui/material";

//2. function definaction area
function App() {

  //2.1 hook variable hook variable are state variable
  const [payload,setPayload] = useState({   
                                "data": {
                                  "name": "",
                                  "sarname": ""
                                } 
                            });
                          
  

  //2.2 function definaction area
  let Handlechange = (e) => {
    console.log(e.target.name);
    console.log(e.target.value);
    console.log("before setPayload", payload);
    setPayload({
      "data": {
        ...payload.data,
        [e.target.name]: e.target.value
                
      }
    });
    console.log("after setPayload", payload);
  
  
  };
  //2,3 return statement area

  return (
    <>
      <TextField
        name="name"
        label="First Name"
        variant="outlined"
        onChange={Handlechange}
        
      />

      <TextField
        name="sarname"
        label="Last Name"
        variant="outlined"
        onChange={Handlechange}
        
      />
      <Button variant="contained">Contained</Button>
    </>
  )
}

//3. export area
// name export
// dafult export
export default App
