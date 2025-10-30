import {jwtDecode} from "jwt-decode"
import { useContext } from "react"
import { usetoken } from "../../main"
import { useNavigate } from "react-router-dom"
const Profile =()=>{
    const navigate=useNavigate()
   const token= useContext(usetoken)
const user= jwtDecode(token)
console.log(user)
const handleBack=()=>{
navigate("/home")
}
return(
    <div>
        <div style={{display:"flex",gap:"10%",justifyContent:"center",backgroundColor:"greenyellow",width:"100%"}}>

            <div><h4 onClick={handleBack}>Home</h4> 
</div>
            <div><h4 onClick={()=>{navigate("/blog")}}>Create Blog</h4>
</div>
        </div>

        <h3>My Profile</h3>
        <div>
  <img
                                        src={`http://localhost:4000/uploads/${user.image}`}
                                        alt={user.userName}
                                        style={{ width: "200px", borderRadius: "8px" }}
                                    />            <h4>{user.userName}</h4>
            <p>{user.mail}</p>
            <p>{user.gender}</p>
            <p>{user.age}</p>
        </div>
    </div>
)
    
}

export default Profile;