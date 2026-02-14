 import express from "express"
 import { Islogin } from "../middl/authCheck.js"
 import path from "path"
 import { fileURLToPath } from 'url';
 import fs from "fs";
 const router=express.Router()
 const __filename = fileURLToPath(import.meta.url);
 let __dirname = path.dirname(__filename);
 __dirname=path.resolve(__dirname,"..")
 
 router.get("/", Islogin, (req, res) => {
  let username=req.user.username
  let dbpath=path.join(__dirname, "db/db.json")
let postpath=path.join(__dirname, "db/post.json")
let db=JSON.parse(fs.readFileSync(dbpath,"utf-8"))
let post=JSON.parse(fs.readFileSync(postpath,"utf-8"))
let data=post.post.filter((a)=>a.isPublic===true)
for (const element of data){
  if(element.likedBy.includes(username)){
    element.islike=true
  }
  else{
    element.islike=false
  }
}

data.forEach((obj) => {
 let UserCheck= obj.username;
  console.log( obj.username);
  if(username==UserCheck){
   console.log(true);
   obj.IsEdit=true
  }
  else{
    console.log(true);
    obj.IsEdit=false
  }
});
console.log(data);

   res.render("instamain",{post:data})
 })
 router.get("/login", (req, res) => {
 
   res.render("login")
 })
 export default router