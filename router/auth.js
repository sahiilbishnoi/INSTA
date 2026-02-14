import express from "express"
import fs from "fs";
import bcrypt from "bcrypt";
import path from "path"
import { fileURLToPath } from 'url';
import jwt from "jsonwebtoken";
import { Islogin } from "../middl/authCheck.js"
import { v4 as uuidv4 } from 'uuid';

import { CreateOtp, SendMail } from "../utils/otpManager.js";

const __filename = fileURLToPath(import.meta.url);
let __dirname = path.dirname(__filename);
__dirname = path.resolve(__dirname, "..")
const router = express.Router()


let otps = {}



router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  let filepath = path.join(__dirname, "db/db.json")
  let db = JSON.parse(fs.readFileSync(filepath, "utf-8")) || {}
  if (db[username]) {
    let result = await bcrypt.compare(password, db[username].password)
    if (result) {
      let token = jwt.sign({ username }, "bishnoiii")
      res.cookie("token", token)
      res.redirect("/")
    }

    else {
      res.send("something went wronggg...")
    }
  }
  else {
    res.send("something went wrong")
  }

})
router.get("/signup", (req, res) => {
  res.render("signup")
})
router.get("/logout", (req, res) => {
  res.cookie("token", "")
  res.redirect("login")

})
router.post("/signup", async (req, res) => {
  const { username, email, password } = req.body
  let filepath = path.join(__dirname, "db/db.json")
  let otp = CreateOtp()
  SendMail(email, otp)
  otps[email] = {
    otp,
    createAt: Date.now(),
    username,
    email,
    password
  }
  res.redirect(`/auth/verify-otp?email=${encodeURIComponent(email)}`)







})


router.get("/verify-otp", (req, res) => {
  res.render("form", { email: req.query.email })
})
router.post("/verify-otp", async (req, res) => {
  const { email, otp } = req.body;
  let filepath = path.join(__dirname, "db/db.json")
  console.log(otps[email].otp, otp);
  let record = otps[email].otp
  if (!record) {
    return res.send("No OTP found or already verified. Please sign up again.");
  }
  if (record != otp) {
    return res.send("Invalid OTP, please try again.");
  }
  let db = JSON.parse(fs.readFileSync(filepath, "utf-8")) || {}
  console.log(otps[email].email, otps[email].password, otps[email].username, db);
  let salt = await bcrypt.genSalt(10);
  console.log(salt);
  let hasPassword = await bcrypt.hash(otps[email].password, salt)
  console.log(hasPassword);
  db[otps[email].username] = {
    username: otps[email].username,
    email: otps[email].email,
    password: hasPassword
  }
  fs.writeFileSync(filepath, JSON.stringify(db))
  let token = jwt.sign({ username: otps[email].username }, process.env.JWT_KEY)
  res.cookie("token", token)

  res.json({ redirect: "/" })


});
router.get("/post", Islogin, (req, res) => {
  res.render("postform")
})
router.post("/post", Islogin, (req, res) => {
  let { postname, imgurl, content } = req.body;
  let dbpath = path.join(__dirname, "db/db.json")
  let postpath = path.join(__dirname, "db/post.json")
  let db = JSON.parse(fs.readFileSync(dbpath, "utf-8"))
  let post = JSON.parse(fs.readFileSync(postpath, "utf-8"))
  let user = db[req.user.username]
  console.log(user)
  console.log(user);
  let postdata = {
    postname,
    imgurl,
    content,
    isPublic: req.body.isPublic ? true : false,
    createdAt: new Date().getTime(),
    username: req.user.username,
    _id: uuidv4(),
    likedBy: []
  }
  if (!post.post) {
    post.post = []
  }
  post.post.push(postdata)

  if (!user.post) {
    user.post = []
  }

  user.post.push(postdata._id)
  fs.writeFileSync(postpath, JSON.stringify(post, null, 2))
  fs.writeFileSync(dbpath, JSON.stringify(db, null, 2))
  res.redirect("/")

})
router.post("/post/like",Islogin,(req,res)=>{
  let username=req.user.username
  const {postid}=req.body
  let postpath = path.join(__dirname, "db/post.json")
  let allpost=JSON.parse(fs.readFileSync(postpath, "utf-8"))
  for(const element of allpost.post){
    if(element._id==postid)
    if(element.likedBy.includes(username)){
      if(!element.likes){
        element.likes=0
      }
      element.likes-=1
      let userindex=element.likedBy.indexOf(username)
      element.likedBy.splice(userindex,1)
      fs.writeFileSync(postpath,JSON.stringify(allpost,null,2))
      console.log('fjkhjkhfjkhkhkhkgkfd')
      return res.status(200).json({result:false})
    }
    else{
      
      if(!element.likes){
        element.likes=0
      }
      element.likes+=1
      element.likedBy.push(username)
      fs.writeFileSync(postpath,JSON.stringify(allpost,null,2))
      console.log("true.........")
      return res.status(200).json({result:true})
    }
  }
  return res.status(404).json({result:"not found"})

})
router.delete("/post/delete",Islogin,(req,res)=>{

  let dbpath = path.join(__dirname, "db/db.json")
  let postpath = path.join(__dirname, "db/post.json")
  let db = JSON.parse(fs.readFileSync(dbpath, "utf-8"))
  let posts = JSON.parse(fs.readFileSync(postpath, "utf-8"))
  const {id}=req.body
  let post=posts.post.findIndex(key=>key._id==id)
  posts.post.splice(post,1)
  let userPostID=db[req.user.username].post.findIndex(key=>key==id)
  db[req.user.username].post.splice(userPostID,1)
  fs.writeFileSync(dbpath,JSON.stringify(db,null,2))
  fs.writeFileSync(postpath, JSON.stringify(posts,null,2))
  return res.status(200).json({message:"delete done....",success:true})
  

})
router.post("/post/edit",Islogin,(req,res)=>{
  const {postId,postname,imgurl,content,isPublic}=req.body;
  console.log(postId,postname,imgurl,content,isPublic);
  let postpath = path.join(__dirname, "db/post.json")
  let allpost=JSON.parse(fs.readFileSync(postpath, "utf-8"))
  for(const element of allpost.post){
    if(element._id==postId){
      element.postname=postname
      element.imgurl=imgurl
      element.content=content
      element.isPublic=isPublic?true:false
      break
    }

  }
  fs.writeFileSync(postpath,JSON.stringify(allpost,null,2))
  res.redirect("/")
})
console.log(path.join(__dirname, "public"))
export default router