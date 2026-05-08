import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Carousel from './Carousel'
import Footer from './Footer'
import Navbar from './Navbar'


const Getproduct = () => {
  const navigate = useNavigate()
  // declare the states here
  const [loading, setLoading] = useState("")
  const [products, setProducts] = useState([])
  const [error, setError] = useState("")
  const [search, setSearch] = useState('')
  const [sortOption, setSortOption] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);

  // function to search products 
  const filtered_products = products.filter((item) =>
    item.product_name.toLowerCase().includes(search.toLowerCase()) ||
    item.product_description.toLowerCase().includes(search.toLowerCase())
  );
  // SORTING LOGIC GOES HERE 
  const sorted_products = [...filtered_products].sort((a, b) => {
    if (sortOption === "price_low_high") {
      return a.product_cost - b.product_cost;
    }
    if (sortOption === 'price_high_low') {
      return a.product_cost - b.product_cost;
    }
    if (sortOption === "name_asc") {
      return a.product_name.localeCompare(b.product_name)
    }
    if (sortOption === "name_desc") {
      return a.product_name.localeCompare(a.product_name)
    }
    return 0;
  });

  // function to get products
  const getproducts = async () => {
    setLoading("please wait... ")
    try {
      const response = await axios.get("http://deborahpromise.alwaysdata.net/api/getproducts")
      setProducts(response.data)
      setLoading("")
    } catch (error) {
      setError("something went wrong")
      setLoading("")
    }
  }
  // call the function
  useEffect(() => {
    getproducts()
  }, [])
  const imagepath = "http://deborahpromise.alwaysdata.net/static/images/"

  return (
    <div className='container-fluid row '>

      {/* navbar goes here */}
      
      {/* carousel goes here */}
      <Carousel />

      {/* SEARCH AND SORT UI GOES HERE  */}
      <div className='col-md-4 mb-2'>
        <input
          className='form-control'
          type='search'
          placeholder='Search products...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {/* SORT DROPDOWN  */}
      <div className='col-md-4 mb-2'>
        <select
          className='form-control'
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}>
          <option value="">Sort Products</option>
          <option value="price_low_high">Price: Low - High</option>
          <option value="price_high_low">Price:High - Low</option>
          <option value="name_asc">Product Name: A - Z</option>
          <option value="name_desc">Product Name: Z - A</option>
        </select>
      </div>
      <h1 className='text-success'>Available products 🛒</h1>
      {/* bind the states */}
      <h2 className='text-danger'>{loading}</h2>
      <h2 className='text-info'>{error}</h2>

      {/* map the products */}
      {sorted_products.slice(0, visibleCount).map(singleproduct => (
        <div className='col-md-3 mb-4'>
          <div className='card shadow h-100  '>
            <img src={imagepath + singleproduct.product_photo} alt="" style={{ height: "400px" }} />
            <div className='card-body bg-danger  container-fluid '>
              <h1 className='text-secondary'>{singleproduct.product_name}</h1>
              <p>{singleproduct.product_description}</p>
              <b>ksh{singleproduct.product_cost}</b> <br />
              <button className='btn btn-primary' onClick={() => navigate("/makepayment", { state: { singleproduct } })}>Purchase now</button>



            </div>
          </div>


        </div>

      ))}





      <div>
        {/* loadmore button goes here  */}
        {visibleCount < filtered_products.length && (
          <div className="text-center mt-4">
            <button
              className='btn btn-primary'
              onClick={() => setVisibleCount(visibleCount + 8)}>
              Load More
            </button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
export default Getproduct