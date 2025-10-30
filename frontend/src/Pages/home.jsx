import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import UserBlog from "./userBlogPage";
import Profile from "../components/profile/profile";
import { useNavigate } from "react-router-dom";

const Home = () => {

const navigate=useNavigate()

    const [blogs, setBlog] = useState()
    const [showpostForm, setFromPost] = useState(false)

    useEffect(() => {
        const fetchBlogs = async () => {
            const res = await axios.get("http://localhost:4000/blogs")
            setBlog(res.data.data)
            console.log(res.data.data)
        }
        fetchBlogs()

    }, [])

    const handlePost = () => {
        setFromPost(true)
    }
    const handleMyprofile=()=>{
        navigate("/myprofile")
    }
    return (

        <div>


            <div style={{display:"flex",gap:"5%",justifyContent:"center"}}>
                <div>    <h3 onClick={handlePost}>Post Blog</h3>
                </div>
                <div><h3 onClick={handleMyprofile}>My Profile</h3></div>

            </div>

            {
                !showpostForm && (
                    blogs ? (
                        blogs.map((p, i) => (
                            <div key={i} style={{ height: "70%", width: "50%" }}>
                                <h2>{p.title}</h2>
                                {p.image && (
                                    <img
                                        src={`http://localhost:4000/uploads/${p.image}`}
                                        alt={p.title}
                                        style={{ width: "200px", borderRadius: "8px" }}
                                    />
                                )}
                                <div style={{ overflow: "scroll", height: "100px" }}>      <p>{p.content}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No blogs found.</p>
                    )
                )
            }




            {

                showpostForm && (<>
                    <button onClick={() => {
                        setFromPost(false)
                    }}>Close</button>
                    <UserBlog />
                </>
                )
            }
        </div>
    )

}

export default Home;