import axios from 'axios'
import React,{useState} from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {

  // declare the states here 
  const [username, setUsername]= useState("")
  const [Email, setEmail]= useState("")
  const[password,setPassword]= useState("")
  const[phone, setPhone]= useState("")

  // Define the three states for posting data 
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  // function to signup the user 
  const  handlesubmit = async (e) =>{
    e.preventDefault()
    setLoading("please wait...")
    // create a digital envelope to store user inputs 
    // NB: its empty and we need to append(add/attach)
    const formdata = new FormData()
    formdata.append("username",username)
    formdata.append("email",Email)
    formdata.append("password",password)
    formdata.append("phone",phone)
    
    try {
      const response =await axios.post("http://wanjambuni.alwaysdata.net//api/signup",formdata)
      // updatesetSuccess 
      setSuccess(response.data.message)
      // update setloading 
      setLoading("")
    } catch (error) {
      
    }
  }
  return (
    <div className='row  mt-1   justify-content-center '>
      <div  className='col-md-6   card   shadow'>
        <h1>Signup</h1>
        {/* bind the states  */}
        <h2 className="text-warning">{loading}</h2>
        <h2 className='text-success'>{success}</h2>

        <form action=""  onSubmit={handlesubmit}>
          <input type="text" className="form-control" placeholder='Enter username' onChange={(e)=> setUsername(e.target.value)} /> <br />
          <input type="Email" className="form-control" placeholder='Enter Email' onChange={(e)=> setEmail (e.target.value)}/> <br />
          <input type="password" className="form-control" placeholder='Enter password'onChange={(e)=> setPassword (e.target.value)} /> <br />
          <input type="tel" className="form-control" placeholder='Enter phone' onChange={(e)=> setPhone (e.target.value)}/> <br />

         <button type='submit' className='btn btn-primary w-100'>Sign Up</button>
         <p>Already have an account?<Link to="/signin">Signin</Link></p>
        </form>
      </div>
    </div>
  )
}

export default Signup