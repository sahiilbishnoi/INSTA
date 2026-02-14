 import jwt from "jsonwebtoken"
 
 
 export function Islogin(req, res, next) {
   console.log(req.cookies);
   let token = req.cookies.token;
   if (!token || token === '') {
     res.redirect("/login")
     return
   }
   try {
     let data = jwt.verify(token, process.env.JWT_KEY)
     console.log(data)
     req.user = data
     next();
   }
   catch (err) {
     console.log(err.message);
   }
 
 
 };