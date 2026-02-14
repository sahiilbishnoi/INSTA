import nodemailer from "nodemailer"
import {randomInt} from "crypto"

async function SendMail(email,otp) {
    let transportLayer=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.ADMIN_EMAIL,
            pass:process.env.ADMIN_PASS
        }
    })
    const mailOption={
        from:process.env.ADMIN_EMAIL,
        to:email,
        subject:"otp sending for testing",
        text:otp
    }
    try{
        let info= await transportLayer.sendMail(mailOption)
        console.log(info);
    }
    catch(err){
        console.log(err.message);
    }
    
}
function CreateOtp(){
    return String(randomInt(0,100000)).padStart(6,"0")
}
export {SendMail,CreateOtp}
