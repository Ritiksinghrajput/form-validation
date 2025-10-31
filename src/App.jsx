import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';

const App = () => {

  const [fullName, setfullName] = useState('')
  const [Eamil, setEamil] = useState('')
  const [Password, setPassword] = useState('')
  const [ConfirmPass, setConfirmPass] = useState('')
  const [Error, setError] = useState('')
  const [Users, setUsers] = useState('')

  const submitHandler = (e) => {
    e.preventDefault();

    if(Password.length < 8){
      setError('password must contain 8 characaters or more')
      return;
    }

    if(Password != ConfirmPass){
      setError('password and confirm password must same')
      return;
    }

    if(!/[!@#$%^&*()_+?><.,]/.test(Password)){
      setError('password must contain any spacial character')
      return;
    }

    if(!/[A-Z]/.test(Password)){
      setError('password must contain a capital letter')
      return;
    }   

    setUsers([...Users,{fullName,Eamil,Password}])

    setError('')
    setfullName('')
    setEamil('')
    setPassword('')
    setConfirmPass('')
    
toast.success('Login successfull! ✅', {
position: "top-right",
autoClose: 3000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
});
  }
  return (
    <div className='h-screem flex items-center pt-20 justify-center pt-30%'>
      <div className='bg-white rounded-xl p-6 w-96'>
        <form onSubmit={(e) => {
          submitHandler(e)
        }}
          className='flex flex-col items-center gap-2'>
          <h2 className='text-2xl font-bold mb-4 text-gray-800 text-center'>Create an Account</h2>
          <input required value={fullName}
            onChange={(e) => {
              setfullName(e.target.value)
            }}
            className='border-2 border-gray hover:border-emerald-200 px-3 py-1 text-xl rounded-xl' type="text" placeholder='Enter Name' />
          <input required value={Eamil}
            onChange={(e) => {
              setEamil(e.target.value)
            }}
            className='border-2 border-gray hover:border-emerald-200 px-3 py-1 text-xl rounded-xl' type="email" placeholder='Enter Your email' />
          <input required value={Password}
            onChange={(e) => {
              setPassword(e.target.value)
            }}
            className='border-2 border-gray hover:border-emerald-200 px-3 py-1 text-xl rounded-xl' type="passwors" placeholder='Enter Password' />
          <input required value={ConfirmPass}
            onChange={(e) => {
              setConfirmPass(e.target.value)
            }}
            className='border-2 border-gray hover:border-emerald-200 px-3 py-1 text-xl rounded-xl' type="password" placeholder='Confirm Password' />

            {Error && (
              <p className='text-red-500 font-medium text-center'>{Error}</p>
            )}  
            <p className='text-sm text-gray-300 text-center py-2'>password must conatin  8 character with <br /> Caps A-Z and Special character </p>
          <button className='text-xl px-3 mt-3 border-gray-400 py-1 rounded-3xl bg-emerald-600 hover:bg-emerald-400'>Submit</button>
        </form>

      </div>
      <ToastContainer>

      </ToastContainer>
     
    
    </div>
  )
}

export default App
