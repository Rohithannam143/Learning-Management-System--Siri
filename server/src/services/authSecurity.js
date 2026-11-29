import {createHmac,randomInt} from "node:crypto";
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
 if(!process.env.RESEND_API_KEY||!process.env.MAIL_FROM)throw Object.assign(new Error("Email verification is not configured. Please contact the administrator."),{statusCode:503});
 const subject=purpose==="register"?"Verify your EduSphere account":"Your EduSphere sign-in code";
 const html=`<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:32px;color:#25223b"><h1 style="color:#7041e8">EduSphere</h1><h2>${subject}</h2><p>Your one-time verification code is:</p><div style="font-size:32px;font-weight:700;letter-spacing:8px;padding:18px;background:#f4f0ff;border-radius:12px;text-align:center">${code}</div><p>This code expires in 10 minutes. Never share it with anyone.</p><p>If you did not request this code, you can ignore this email.</p></div>`;
 const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({from:process.env.MAIL_FROM,to:[email],subject,html})});
 if(!response.ok){const detail=await response.text();console.error("Email provider rejected OTP:",response.status,detail);throw Object.assign(new Error("Unable to send verification email. Please try again later."),{statusCode:502});}
}
