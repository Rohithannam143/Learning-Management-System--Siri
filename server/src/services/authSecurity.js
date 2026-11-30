import {createHmac,randomInt} from "node:crypto";
import nodemailer from "nodemailer";
export function hashCode(code){
 const secret=process.env.JWT_SECRET;
 if(!secret||secret.length<32)throw Object.assign(new Error("JWT_SECRET must contain at least 32 characters"),{statusCode:500});
 return createHmac("sha256",secret).update(String(code)).digest("hex");
}
export function generateCode(){return String(randomInt(0,1000000)).padStart(6,"0");}
export async function verifyCaptcha(token,ip){
 if(!process.env.TURNSTILE_SECRET_KEY)throw Object.assign(new Error("CAPTCHA verification is not configured"),{statusCode:503});
 if(!token)throw Object.assign(new Error("Complete the CAPTCHA verification"),{statusCode:400});
 const body=new URLSearchParams({secret:process.env.TURNSTILE_SECRET_KEY,response:token});
 if(ip)body.set("remoteip",ip);
 const response=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body});
 if(!response.ok)throw Object.assign(new Error("CAPTCHA verification is temporarily unavailable"),{statusCode:503});
 const result=await response.json();
 if(!result.success)throw Object.assign(new Error("CAPTCHA verification failed. Please try again."),{statusCode:400});
}
export async function sendOtp(email,code,purpose){
 const subject=purpose==="register"?"Verify your EduSphere account":"Your EduSphere sign-in code";
 const html=`<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:32px;color:#e8edf8;background:#1c2a3e;border-radius:18px"><p style="color:#b6aaff;font-size:12px;font-weight:bold;letter-spacing:3px">EDUSPHERE</p><h2 style="color:#fff">${subject}</h2><p style="color:#c1ccdc">Your one-time verification code is:</p><div style="font-size:34px;font-weight:700;letter-spacing:9px;padding:20px;background:#2d3b54;border-radius:12px;text-align:center;color:#d0c6ff">${code}</div><p style="color:#aab8cb">This code expires in 10 minutes. Never share it with anyone.</p><p style="color:#8293ac;font-size:12px">If you did not request this code, you can ignore this email.</p></div>`;
 if(process.env.GMAIL_USER&&process.env.GMAIL_APP_PASSWORD){
  try{
   const transporter=nodemailer.createTransport({service:"gmail",auth:{user:process.env.GMAIL_USER,pass:process.env.GMAIL_APP_PASSWORD},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000});
   await transporter.sendMail({from:`EduSphere <${process.env.GMAIL_USER}>`,to:email,subject,html,text:`Your EduSphere verification code is ${code}. It expires in 10 minutes.`});
   return;
  }catch(error){console.error("Gmail SMTP OTP delivery failed:",error instanceof Error?error.message:"Unknown mail error");throw Object.assign(new Error("Unable to send the verification email through Gmail. Check the Gmail app password and try again."),{statusCode:502});}
 }
 if(process.env.RESEND_API_KEY&&process.env.MAIL_FROM){
  const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({from:process.env.MAIL_FROM,to:[email],subject,html})});
  if(!response.ok){const detail=await response.text();console.error("Email provider rejected OTP:",response.status,detail);throw Object.assign(new Error("Unable to send verification email. Check your Resend sender configuration."),{statusCode:502});}
  return;
 }
 throw Object.assign(new Error("Email delivery is not configured. Add GMAIL_USER and GMAIL_APP_PASSWORD for free Gmail SMTP, or configure Resend."),{statusCode:503});
}
