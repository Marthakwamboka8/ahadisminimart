import axios from 'axios'
import React,{useState}from 'react'

const Addproduct = () => {
  // declare the states
  const[product_name,setProductName] = useState("")
  const[product_description,setProductDescription]=useState("")
  const[product_cost,setProductCost]=useState("")
  const[product_photo,setProductPhoto]=useState("")
  // define the 3 states for posting data
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")
  // function to handle submit
  const handlesubmit=async(e)=>{
    e.preventDefault()
    setLoading('please wait as we add products')

    try {
      const data=new FormData()
      data.append("product_name",product_name)
      data.append("product_description",product_description)
      data.append("product_cost",product_cost)
      data.append("product_photo",product_photo)

      const response=await axios.post("https://deborahpromise.alwaysdata.net/api/add_product",data)
      setLoading("")
      console.log(response)
      setSuccess(response.data.success)
    } catch (error) {
      setLoading("")
        setError(error.message) 
    }
  }
  return (
    <div className='row mt-2 justify-content-center '>
      <div className='col-md-6 card shadow p-4'>
        <h1>Add product 💸</h1>
        {/* bind the states */}
        <h6 className='text-info'>{loading}</h6>
        <h6 className='text-success'>{success}</h6>
        <h6 className='text-danger'>{error}</h6>
        <form action="" onSubmit={handlesubmit}>
        <label htmlFor="">product name</label>
        <input type="text" className='form-control' required value={product_name} onChange={(e)=>setProductName(e.target.value)} /><br />
        <label htmlFor="">Description</label>
        <input type="text" className='form-control' required value={product_description} onChange={(e)=>setProductDescription(e.target.value)}  /><br />
        <label htmlFor="">cost(ksh)</label>
        <input type="text" className='form-control' required value={product_cost} onChange={(e)=>setProductCost(e.target.value)} /><br />
        <label htmlFor="">Product photo</label>
        <input type="file" accept='image/*' className='form-control' required  onChange={(e)=>setProductPhoto(e.target.files[0])} /><br />
        <button type='submit' className='btn btn-primary w-100'>Add product</button>
        </form>
      </div>
    </div>


  )
}

export default Addproduct