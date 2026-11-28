import {BrowserRouter,Navigate,Route,Routes} from "react-router-dom";
import {AuthProvider,useAuth} from "./auth/AuthContext";
import StudentLayout from "./layout/StudentLayout";
import CoursesPage from "./pages/CoursesPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import PlaceholderPage from "./pages/PlaceholderPage";
import RegisterPage from "./pages/RegisterPage";
import StudentDashboard from "./pages/StudentDashboard";
function AppRoutes(){
 const {user}=useAuth();
 return <Routes><Route path="/" element={<LandingPage/>}/><Route path="/login" element={user?<Navigate to="/dashboard" replace/>:<LoginPage/>}/><Route path="/register" element={user?<Navigate to="/dashboard" replace/>:<RegisterPage/>}/><Route element={<StudentLayout/>}><Route path="/dashboard" element={<StudentDashboard/>}/><Route path="/courses" element={<CoursesPage/>}/><Route path="/catalogue" element={<CoursesPage/>}/><Route path="/calendar" element={<PlaceholderPage/>}/><Route path="/progress" element={<PlaceholderPage/>}/><Route path="/profile" element={<PlaceholderPage/>}/><Route path="/settings" element={<PlaceholderPage/>}/><Route path="/help" element={<PlaceholderPage/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes>;
}
export default function App(){return <BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>;}
