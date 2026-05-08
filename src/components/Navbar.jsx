import React, { useEffect, useState } from 'react'

const Navbar = () => {
    const [user, setUser] = useState(null)
    useEffect(() => {
        const loggedUSer = JSON.parse(localStorage.getItem("user"))
        setUser(loggedUSer)
    }, [])
    const logout = () => {
        localStorage.removeItem("user")
        setUser(null)
    }
    return (
        <section class="row">
            <div class="col-md-12">
                {/* <!-- a nav with the navbar content  --> */}
                <nav class="navbar  navbar-expand-md  bg-light">
                    <a href="" class="navbar-brand  text-success ">Mini-mart</a>
                    <button class="navbar-toggler" data-bs-target="#navbarcollapse" data-bs-toggle="collapse">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    {/* <!-- a division containing the links  --> */}
                    <div class="collapse navbar-collapse" id="navbarcollapse">
                        <div class="navbar-nav">
                            <a href="/" class="nav-link">Home</a>
                            <a href="/addproduct" class="nav-link">Add product</a>
                            {user ? (
                                <>
                                    <span className="nav-link">Welcome to Ahadi's mini-mart {user.username}</span>
                                    <button onClick={logout} className="btn btn-danger">
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <a href="/signin" className="nav-link">Signin</a>
                                    <a href="/signup" className="nav-link">Signup</a>
                                </>
                            )}


                        </div>
                    </div>
                </nav>
            </div>
        </section>

    )
}

export default Navbar