const express = require("express")
const app = express()
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const mysql = require("mysql2")
const cors = require("cors")
const multer = require("multer")
const path = require("path")
const { error } = require("console")
require("dotenv").config()
const db = mysql.createConnection({
    host: "localhost",
    password: "Srikanth@214",
    database: "userblog",
    user: "root"
})
app.use(express.json())
app.use(cors())
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(
  cors({
    origin: [
      "http://localhost:5173", 
      "http://localhost:5174",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
const verify= (req,res,next)=>{
    console.log("ok")
    const token = req.headers.authorization?.split(" ")[1]
    console.log(token)
  const decode=  jwt.verify(token,process.env.SECRET_KEY)
  req.user=decode
    console.log(decode)
next()
}

const storage = multer.diskStorage({
    destination:"./uploads",
    filename:(req,file,cb)=>
        cb(null,Date.now()+path.extname(file.originalname))

})
const Upload=multer({storage})
app.post("/register", (req, res) => {
    const { userName, mail, password, gender, age } = req.body
    db.query("SELECT * FROM users WHERE mail = ?", [mail], async (err, results) => {
        if (results[0]) {
            return res.json({ data: "User Already Exists / Email Already Registered" })
        }
        else {
            const hashPassword = await bcrypt.hash(password, 10)
            db.query("INSERT INTO users (userName,mail,password,gender,age) VALUES (?,?,?,?,?)", [userName, mail, hashPassword, gender, age], (err) => {
                if (err) return res.json({ message: "User Not able to Insert" })
                res.json({ message: "Registered Successfully" })
            })
        }


    })
})
app.post("/login",async(req,res)=>{
        const { mail, password } = req.body
        console.log("line 54",req.body)
        db.query("SELECT * FROM users WHERE mail= ?",[mail], async(err,results)=>{
            if (err) return res.json({error:err})
            const user= results[0]
        if(user===0) return res.json({data:"Invaild Credentails"})
            console.log("57 57",user)
            const hash=await bcrypt.compare(password,user.password)
            const token = jwt.sign(user,process.env.SECRET_KEY,{
                expiresIn:"1hr"
            })

            if (hash) return res.json({data:user,token})
             
                res.json({data:"Invalid Credentails"})
        })

})

app.post("/postBlog",verify,Upload.single("image"),(req,res)=>{
    const { title,content}= req.body
    const image = req.file ? req.file.filename : null;

    db.query("INSERT INTO blog(user_id,title,content,image) VALUES(?,?,?,?)",[req.user.id,title,content,image],(err)=>{
      if(err)  return res.json({error:err})
        res.json({message:"Blog created"})
    })
})


app.get("/blogs",(req,res)=>{
    db.query("SELECT * FROM blog ORDER BY post_id DESC",(err,results)=>{
               if(err) return res.json({error:err})
                res.json({data:results})
    })
})









const port = process.env.PORT




app.listen(port,()=>{
    console.log(`Server running on http://localhost/${port}`)
})
