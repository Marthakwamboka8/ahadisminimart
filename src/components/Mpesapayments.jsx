import axios from 'axios'
import React, { useState } from 'react'
import { data, useLocation } from 'react-router-dom'
const Mpesapayments = () => {
const{singleproduct}=useLocation().state || {}
// decale the state
const [phone,setPhone]=useState("")
// 3 states of posting data
const[loading,setLoading]=useState("")
const[error,setError]=useState("")
const[success,setSuccess]=useState("")
// function to make payments
const handlesubmit=async(e)=>{
  e.preventDefault()
  setLoading("please wait....")
  // create an empty digital envelope to store user inputs
   const data=new FormData()
  data.append("phone",phone)
  data.append("amount",singleproduct.product_cost)
  try {
    const response=await axios.post("https://deborahpromise.alwaysdata.net/api/mpesa_payment",data)
    setSuccess(response.data.message)
    setLoading("")

  } catch (error) {
    setLoading("")
        setError(error.message) 
  }
 
}
  const imagepath="http://deborahpromise.alwaysdata.net/static/images/"

  return (
    <div className='row justify-content-center'>
      <h1 className='text-danger text-center'>Make payment-Lipa na mpesa</h1>
      <div className='card shadow col-md-8 p-4'>
       
      {/* image goes here */}
            <img src={ imagepath  + singleproduct.product_photo} alt="" style={{height:"400px",objectFit:"fill"}} />

      <h5 className='text-info text-start'>{singleproduct.product_name}</h5>
      <p className='text-start'>{singleproduct.product_description}</p>
      <b className='text-success'>{singleproduct.product_cost}</b><br />
      {/* bind the states */}
      <h2 className='text-danger'>{loading}</h2>
      <h2 className='text-info'>{error}</h2>
      <h2 className='text-warning'>{success}</h2>
      <form action="" onSubmit={handlesubmit}>
        <input type="number" className="form-control" placeholder='Enter your phone 254xxxxx' required value={phone}onChange={(e)=>setPhone(e.target.value)} /><br />
        <button  type='submit' className='btn btn-info w-100'>Make payment </button>
      </form>
      </div>
    </div>
  )
}

export default Mpesapayments