 import React from 'react'
 
 const Carousel=()=>{

   return (
      <section class="row">
            <div class="col-md-12">
                {/* <!-- major div with the carousel images --> */}
                <div class="carousel slide" data-bs-ride="carousel" id="mycarousel">
                    {/* <!-- wrapper starts here --> */}
                     <div class="carousel-inner">
                        {/* <!-- div 1 --> */}
                        <div class="carousel-item active">
                            <img src="/images/carousel1.png " alt="" height={400} class="d-block w-100"/>
                        </div>
                        {/* <!-- div 2 --> */}
                         <div class="carousel-item">
                            <img src="images/carousel2.jpg" alt="" height={400} class="d-block w-100"/>
                         </div>
                         {/* <!-- div 3 --> */}
                          <div class="carousel-item">
                            <img src="images/carousel3.gif" alt="" height={500} class="d-block w-100"/>
                          </div>
                          {/* <!-- end of div 3 --> */}
                     </div>
                     {/* <!-- wrapper end here --> */}
                      {/* <!-- controller starts here --> */}
                       <a href="#mycarousel"
                       class="carousel-control-prev"
                       data-bs-slide="prev"
                       >
                        <span class="carousel-control-prev-icon bg-success"></span>
                       </a>
                       {/* <!-- second controller --> */}
                        <a href="#mycarousel"
                        class="carousel-control-next"
                           data-bs-slide="next"
                        >
                            <span class="carousel-control-next-icon bg-success"></span>
                        </a>
                </div>
            </div>
        </section>
   )
 }
 
 export default Carousel