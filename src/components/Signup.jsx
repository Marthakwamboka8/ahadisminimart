import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setloading] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  //function to handle form submission
  const submit = async (e) => {
    //prevent normal behavior of reload coz it resets our states
    e.preventDefault()
    setloading('please wait as we sign you up...')//message on the progress to the user
    //console.log(function invoked)
    try {
      //create form data objects which allows key-value pairs
      const data = new FormData()
      //appending key value to our data object
      data.append("username", username)
      data.append("email", email)
      data.append("phone", phone)
      data.append("password", password)

      const response = await axios.post("https://deborahpromise.alwaysdata.net/api/signup", data)
      setloading("")
      console.log(response)
      setSuccess(response.data.success)


      //clear form
      setUsername("")
      setEmail("")
      setPhone("")
      setPassword("")


    } catch (error) {
      setloading("")
      setError(error.message)
    }
  }
  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow p-3 text-center'>
        <h1>Sign up 😛</h1>
        <h6 className='text-info'>{loading}</h6>
        <h6 className='text-success'>{success}</h6>
        <h6 className='text-danger'>{error}</h6>
        <form onSubmit={submit}>
          {username}
          <input type="text" placeholder=' 👤 Enter username' className='form-control' required value={username} onChange={(e) => setUsername(e.target.value)} />
          <br />
          {email}
          <input type='email' placeholder=' 📧 Enter Email' className='form-control' required value={email} onChange={(e) => setEmail(e.target.value)} /> <br />
          {phone}
          <input type="tel" placeholder='📞 Enter phone number ' className='form-control' required value={phone} onChange={(e) => setPhone(e.target.value)} /> <br />
          {password}
          <input type="password" placeholder=' 🔒Enter password ' className='form-control' required value={password} onChange={(e) => setPassword(e.target.value)} /> <br />
          <button type='submit' className='btn btn-primary'>Signup</button>
        </form>
        <p>Already have an account? <Link to={'/signin'}>signin</Link></p>
      </div>

    </div>
  )
}

export default Signup