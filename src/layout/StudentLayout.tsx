import {useState} from "react";
import {Navigate,Outlet} from "react-router-dom";
import {useAuth} from "../auth/AuthContext";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
export default function StudentLayout(){
 const [sidebarOpen,setSidebarOpen]=useState(false);const {user,loading}=useAuth();
 if(loading)return <div className="auth-loading">Loading your learning space…</div>;
 if(!user)return <Navigate to="/login" replace/>;
 return <div className="app-shell"><Sidebar open={sidebarOpen} onClose={()=>setSidebarOpen(false)}/><div className="app-main"><Topbar onMenuClick={()=>setSidebarOpen(true)}/><main className="page-content"><Outlet/></main></div></div>;
}
