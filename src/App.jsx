import React from 'react'
import './index.css'
import { IoMdContact } from "react-icons/io";
import { IoIosCall } from "react-icons/io";
import { useState } from 'react'
const App = () => {

  const [title, setTitle] = useState('')
  const [number, setNumber] = useState('')

  const [allUsers, setAllUsers] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const oldUsers = [...allUsers]
    oldUsers.push({title,number})
    console.log(oldUsers);
    
    setAllUsers(oldUsers)
    
    setTitle('')
    setNumber('')
  }


  return (
    <div className='flex itms-center w-screen h-screen bg-[#1e0515]'>
      <div className='flex flex-col w-1/3  items-center justify-evenly gap-4 py-32 px-10'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <h1 className='text-white text-center font-semibold text-3xl mb-10 uppercase'>Contact Save</h1>
        <input  className='bg-[#e2e8f07d] m-2 p-2 rounded-md w-full' 
        type="text" 
        placeholder='Enter your name' 
        value={title}
        required
        onChange={(e)=>{
          setTitle(e.target.value)          
        }}
        />
        <input className='bg-[#e2e8f07d] m-2 p-2 rounded-md w-full'
        type="number" 
        placeholder='Enter Mobile number' 
        value={number}
        required
        onChange={(e)=>{
          setNumber(e.target.value)          
        }}
        />


        <button className='bg-[#6d2c5595]  m-2 p-2 rounded-md w-full uppercase font-bold text-[#ffffffa9] text-xl hover:text-white cursor-pointer active:scale-95 hover:bg-[#6d2c55]'>Save</button>
      </form>
    </div>
      
    <div className='w-2/3 flex flex-col  gap-2  overflow-y-auto h-screen p-4'>

      {allUsers.map((elem,idx)=>  (
          <div  key={idx} className='flex rounded-md  bg-[#45243afa] h-16 m-2 p-2 items-center justify-between  ' >

          
          <div className='flex items-center gap-4'>
              <IoMdContact className='text-[#ffffffbf] text-4xl'/>

            <div>
              <h1 className='text-gray-200 capitalize text-xl'>{elem.title}</h1>
              <h2 className='text-[#ffffffbf] text-xs'>{elem.number}</h2>
            </div>
          </div>
        

         <div className='flex flex-col items-center'><IoIosCall className='text-[#ffffffbf] text-2xl'/> <p className='text-xs text-[#ffffffbf]'>9:00pm</p></div>
         </div>
         
         
      ))}

      </div>
    </div>
    
  )
}

export default App
