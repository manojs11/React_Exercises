import React, { useEffect, useState } from 'react'

export default function Timer() {
    const [toggle,setToggle]=useState(false);
    console.log('Timer Component Mounted');
  return (
    <div>
        <button onClick={()=>{
            setToggle(!toggle);
        }}>
        Click Me
        </button>
        {console.log(toggle)}

        {toggle && <DemoComponent/>}
    </div>
  );
}


function DemoComponent(){
    console.log("Demo Component mounted");

    useEffect(()=>{
        console.log('useEffect in Demo Component');

        const taskOne =setInterval(()=>{
            console.log('testing');
        },1000)

        return()=>{
            clearInterval(taskOne);
            console.log("Cleanup function called and demo component unmounted");
        };
     
    },[]);

    return <h1>I'm from Demo Component</h1>
}