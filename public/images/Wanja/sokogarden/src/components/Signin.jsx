import axios from 'axios'
import React, { useState } from 'react'
import { Link} from 'react-router-dom'

const Signin = () => {
  // declare the states here 
  const[email,setEmail]=useState("")
  const[password,setPassword]= useState("")

  // define 3 states for posting data 
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  // function to handlesubmit 
  const handlesubmit = async(e) =>{
   e.preventDefault()
   setLoading("please wait...")

  //  create a digital envelope to store user inputs 
  const formdata = new FormData()
  formdata.append ("email",email)
  formdata.append ("password",password)

  try{
    const response = await axios.post("http://wanjambuni.alwaysdata.net//api/signin",formdata)
    // update success 
    setSuccess(response.data.message)
    // update setLoading
    setLoading("")
     } catch (error) {
  }

  }
  return (
      <div className ='row  mt-2 justify-content-center '>
      <div  className='col-md-6   card   shadow'>
      <h1>signin</h1>

       {/* bind the states  */}
        <h2 className="text-warning">{loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>

      <form action=""onSubmit={handlesubmit}>
     <input type="Email" className="form-control" placeholder='Enter Email'onChange={(e)=> setEmail (e.target.value)}></input> <br />
     <input type="password" className='form-control'placeholder='Enter password'onChange={(e)=> setPassword (e.target.value)}  /> <br />
     <button type='submit' className='btn btn-primary w-100'>sign In</button>
     <p>Don't have an account? <Link to="/sign In">signin</Link></p>
      </form>
      </div>
    </div>
  )
}

export default Signin