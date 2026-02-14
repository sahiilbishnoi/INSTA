import express from "express"
import path from "path"
import { fileURLToPath } from 'url';
import cookieParser from "cookie-parser";

import dotenv from "dotenv"
dotenv.config({
  path: './.env'
})
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express()
import MainRouter from "./router/main.js"
import AuthRouter from "./router/auth.js"



app.set("view engine", "ejs")


app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(express.json())
app.use("/",MainRouter)
app.use("/auth",AuthRouter)


console.log(path.join(__dirname, "public"))


app.listen(5000)