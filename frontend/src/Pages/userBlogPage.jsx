import axios from "axios"
import { useContext } from "react"
import { useState } from "react"
import { usetoken } from "../main"
import { useNavigate } from "react-router-dom"

const UserBlog=()=>{

const token=useContext(usetoken)
console.log("token",token)
    const [title,setTitle]=useState("")
        const [image,setImage]=useState("")
    const [content,setContent]=useState("")
      const [preview, setPreview] = useState(null); 
const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // 👈 Goes back to the previous page
  };
const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file)); // 👈 preview URL
    } else {
      setPreview(null);
    }
  };
    const handleSubmit= async(e)=>{
         e.preventDefault()
        const form = new FormData()
        form.append("title",title)
form.append("image",image)
form.append("content",content)

const res= await axios.post("http://localhost:4000/postBlog",form,{
    headers:{
        authorization:"Bearer "+token,
        "Content-Type":"multipart/form-data"
    }
})

alert("blog created")
    setTitle("");
    setImage("");
    setContent("");

    e.target.reset();


    }

return(
    <div>

<div>
      <button onClick={handleBack}>⬅ Go Back</button>

    <h3>Create Blog</h3>
    <form style={{display:"flex",flexDirection:"column"}} onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input id="title" onChange={(e)=>{setTitle(e.target.value)}}></input> <br></br>
        <label htmlFor="image">Images Post</label>
        <input id="image" type="file"onChange={handleImageChange}></input> <br></br>
    {preview && (
        <div style={{height:"200px",width:"200px", display:"flex",justifyContent:"center"}}>
               <img
              src={preview}
              alt="Preview"
              style={{
                width: "100%",
                height:"100%",
                maxWidth: "300px",
                borderRadius: "8px",
                marginBottom: "10px",
              }}
            />
        </div>
         
          )}
         <label htmlFor="Content">Content</label>
        <input id="Content" type="text" onChange={(e)=>{setContent(e.target.value)} }></input>
        <input type="submit"></input>
    </form>
</div>
    </div>
)
}

export default UserBlog