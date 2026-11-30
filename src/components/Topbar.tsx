import {Bell,LogOut,Menu,Search,Sun} from "lucide-react";
import {useAuth} from "../auth/AuthContext";
interface TopbarProps{onMenuClick:()=>void;}
export default function Topbar({onMenuClick}:TopbarProps){
 const {user,logout}=useAuth();
 return <header className="app-topbar"><button className="icon-button mobile-menu-button" type="button" aria-label="Open navigation" onClick={onMenuClick}><Menu size={20}/></button><label className="global-search"><Search size={18}/><input type="search" placeholder="Search courses, topics and instructors" aria-label="Search courses, topics and instructors"/><kbd>⌘ K</kbd></label><div className="topbar-actions"><button className="icon-button" type="button" aria-label="Appearance settings" disabled><Sun size={19}/></button><button className="icon-button notification-button" type="button" aria-label="Notifications" disabled><Bell size={19}/><span className="notification-dot"/></button><div className="profile-menu"><div className="avatar">{user?.name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase()||"U"}</div><div className="profile-copy"><strong>{user?.name||"Student"}</strong><span>{user?.role||"student"} account</span></div><button className="icon-button" onClick={logout} title="Sign out" aria-label="Sign out"><LogOut size={16}/></button></div></div></header>;
}
