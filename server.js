import express from 'express'
import mongoose from 'mongoose';
import { users } from './Models/user.js';
import path from 'path';
import multer from 'multer';
import { v2 as cloudinary } from "cloudinary";
const app=express();
cloudinary.config({
  cloud_name: "dohurcbp8",
  api_key: "342841823532461",
  api_secret: "jaHNBWbYtymepYPw7ESxZZvWZEE",
});
app.use(express.static("public"));
const storage = multer.diskStorage({
  destination:"./public/uploads",
  filename: function (req, file, cb) {
   
    cb(null, file.fieldname + '-' + Date.now()+ path.extname(file.originalname));
  }
})
app.use(express.urlencoded({extended:true}))

const upload = multer({ storage: storage })
app.get('/register',(req,res)=>{
    res.render('register.ejs');
})
app.get('/',(req,res)=>{
    res.render('login.ejs');
})
app.post('/register',  upload.single('file'),async(req,res)=>{
    const file=req.file.path;
    const {name, email, password}=req.body;
    try{
        const cloudinaryres=await cloudinary.uploader.upload(file,{
            folder:'NodeJS_Mastery_Course'
        });
        let user = await users.create({
            profileImg:cloudinaryres.secure_url,
            name,password,email
        })
        res.redirect('/');

    }catch(error){
        res.send('<h1>Error has Occured!😮</h1>')
    }

})

app.post('/login',async(req,res)=>{
    const {email, password}=req.body;
    try{
        let user=await users.findOne({email})
        console.log("getting users", user)
        if(!user){
            res.render('login.ejs', {msg:'User Not Found😐'})
        }
        else if(user.password!=password){
            res.render("login.ejs",{msg:"Invalid Password"});
        }
        else{
            res.render('profile.ejs',{user})
        }
    }catch(error){
            res.send('Error has Ocuured!😐')
    }
})
mongoose//packGE THAT COONECT EXPRESS TO MONGODB
  .connect("mongodb+srv://ritiksinha863_db_user:Ej0MNYCCappandk9@cluster0.0fcksyc.mongodb.net/", {
    dbName: "Nodejs_Mastery_Course",
  })
  .then(() => console.log("mongodb connected.."))
  .catch(() => console.log("failed"));
const port=5000;
app.listen(port,()=>{
    console.log(`sever is running on port ${port}`)
})