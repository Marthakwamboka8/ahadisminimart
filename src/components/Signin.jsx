import axios from 'axios'
import React, { use, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setloading] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const submit = async (e) => {
        e.preventDefault()
        setloading("please wait us we sign you in")

        try {
            const data = new FormData()
            data.append("email", email)
            data.append("password", password)

            const response = await axios.post("https://deborahpromise.alwaysdata.net/api/signin", data)
            setloading("")
            console.log(response)
            if (response.data.user) {
                localStorage.setItem("user", JSON.stringify(response.data.user))
                navigate("/")

            } else {
                setError(response.data.message)
            }
        } catch (error) {
            setloading("")
            setError(error.message)

        }
    }

    return (
        <div className='row mt-4 justify-content-center'>
            <div className='card shadow text-center col-md-6 p-4'>
                <h1>Sign in ☑️</h1>
                <h6 className='text-info'>{loading}</h6>
                <h6 className='text-danger'>{error}</h6>
                <form onSubmit={submit}>
                    {email}
                    <input type='email' placeholder='Enter email' className='form-control' required value={email} onChange={(e) => setEmail(e.target.value)} /> <br />
                    {password}
                    <input type="password" placeholder='Enter password' className='form-control' require
                        value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type='submit' className='btn btn-primary'>Sign in</button>
                </form>
                <p>Don't have an account? <Link to={'/signup'}>Sign up</Link></p>
            </div>

        </div>
    )
}

export default Signin