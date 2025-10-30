import { useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
const Register=()=>{
const [form,setForm]= useState({
mail:"",
password:""
})
const handleChange =(e)=>{
e.preventDefault()

   setForm({...form,[e.target.name]:e.target.value})

}
const handleSubmit=async()=>{
    const res = await axios.post("http://localhost:4000/login",
        form
    )
    console.log(form)
    console.log(res.data)
}
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <h1>Register</h1>
                <label htmlFor="email">Enter Your Email</label>
                <input id="email" name="mail" value={form.mail} onChange={handleChange}></input> <br></br>
                <label htmlFor="password">Enter Password</label>
                <input id="password" name="password" value={form.password}  onChange={handleChange} ></input> <br></br>
                <input type="submit" ></input>
            </form>

            <div> 

                <Link to={"/"} >Already have an account / Login</Link>
            </div>
        </div>
    )
}

export default Register