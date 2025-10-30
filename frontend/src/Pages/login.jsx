import { useState } from "react"
import axios from "axios"
import { Link, useNavigate } from "react-router-dom"
const Login=()=>{
    const navigate=useNavigate()
const [form,setForm]= useState({
mail:"",
password:""
})
const handleChange =(e)=>{
e.preventDefault()

   setForm({...form,[e.target.name]:e.target.value})

}
const handleSubmit=async(e)=>{
    e.preventDefault()

    const res = await axios.post("http://localhost:4000/login",
        form
    )
    console.log(form)
    console.log(res.data)
    const data = res.data
    localStorage.setItem("token",data.token)
    
        navigate("/home")
    
}
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Enter Your Email</label>
                <input id="email" name="mail" value={form.mail} onChange={handleChange}></input> <br></br>
                <label htmlFor="password">Enter Password</label>
                <input id="password" name="password" value={form.password}  onChange={handleChange} ></input> <br></br>
                <input type="submit" ></input>
            </form>

            <div> 

                <Link to={"/register"}>Don't have an account / Register</Link>
            </div>
        </div>
    )
}

export default Login