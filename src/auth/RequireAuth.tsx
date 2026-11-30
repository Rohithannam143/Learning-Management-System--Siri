import type {ReactNode} from "react";
import {Navigate,useLocation} from "react-router-dom";
import {useAuth} from "./AuthContext";
export default function RequireAuth({children,roles}:{children:ReactNode;roles?:string[]}){
 const {user,loading}=useAuth();const location=useLocation();
 if(loading)return <div className="auth-loading">Loading your learning space…</div>;
 if(!user)return <Navigate to="/login" replace state={{from:location.pathname}}/>;
 if(roles&&!roles.includes(user.role))return <Navigate to="/dashboard" replace/>;
 return <>{children}</>;
}
