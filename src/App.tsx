import {BrowserRouter,Navigate,Route,Routes} from "react-router-dom";
import {AuthProvider,useAuth} from "./auth/AuthContext";
import StudentLayout from "./layout/StudentLayout";
import CoursesPage from "./pages/CoursesPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import PlaceholderPage from "./pages/PlaceholderPage";
import RegisterPage from "./pages/RegisterPage";
import StudentDashboard from "./pages/StudentDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import InstructorCoursesPage from "./pages/InstructorCoursesPage";
import CourseCreatePage from "./pages/CourseCreatePage";
import AdminUsersPage from "./pages/AdminUsersPage";
import AdminCoursesPage from "./pages/AdminCoursesPage";
import AdminReportsPage from "./pages/AdminReportsPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import InstructorCourseEditor from "./pages/InstructorCourseEditor";
import CourseQuizzesPage from "./pages/CourseQuizzesPage";
import QuizAttemptPage from "./pages/QuizAttemptPage";
import InstructorQuizCreatePage from "./pages/InstructorQuizCreatePage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import ProgressPage from "./pages/ProgressPage";
import CertificatesPage from "./pages/CertificatesPage";
import CalendarPage from "./pages/CalendarPage";
function AppRoutes(){
 const {user}=useAuth();
 const home=user?.role==="admin"?"/admin":user?.role==="instructor"?"/instructor":"/dashboard";
 return <Routes><Route path="/" element={<LandingPage/>}/><Route path="/login" element={user?<Navigate to={home} replace/>:<LoginPage/>}/><Route path="/register" element={user?<Navigate to={home} replace/>:<RegisterPage/>}/>
 <Route element={<StudentLayout/>}><Route path="/dashboard" element={user?.role==="student"?<StudentDashboard/>:<Navigate to={home} replace/>}/><Route path="/courses" element={<CoursesPage/>}/><Route path="/catalogue" element={<CoursesPage/>}/><Route path="/course/:id" element={<CourseDetailPage/>}/><Route path="/course/:id/quizzes" element={<CourseQuizzesPage/>}/><Route path="/quiz/:id" element={<QuizAttemptPage/>}/><Route path="/calendar" element={<CalendarPage/>}/><Route path="/progress" element={<ProgressPage/>}/><Route path="/certificates" element={<CertificatesPage/>}/><Route path="/profile" element={<ProfilePage/>}/><Route path="/settings" element={<SettingsPage/>}/><Route path="/help" element={<PlaceholderPage/>}/>
 <Route path="/instructor" element={user?.role==="instructor"||user?.role==="admin"?<InstructorDashboard/>:<Navigate to={home} replace/>}/><Route path="/instructor/courses" element={user?.role==="instructor"||user?.role==="admin"?<InstructorCoursesPage/>:<Navigate to={home} replace/>}/><Route path="/instructor/courses/new" element={user?.role==="instructor"||user?.role==="admin"?<CourseCreatePage/>:<Navigate to={home} replace/>}/><Route path="/instructor/courses/:id/edit" element={user?.role==="instructor"||user?.role==="admin"?<InstructorCourseEditor/>:<Navigate to={home} replace/>}/><Route path="/instructor/courses/:id/quizzes/new" element={user?.role==="instructor"||user?.role==="admin"?<InstructorQuizCreatePage/>:<Navigate to={home} replace/>}/>
 <Route path="/admin" element={user?.role==="admin"?<AdminDashboard/>:<Navigate to={home} replace/>}/><Route path="/admin/users" element={user?.role==="admin"?<AdminUsersPage/>:<Navigate to={home} replace/>}/><Route path="/admin/courses" element={user?.role==="admin"?<AdminCoursesPage/>:<Navigate to={home} replace/>}/><Route path="/admin/reports" element={user?.role==="admin"?<AdminReportsPage/>:<Navigate to={home} replace/>}/>
 </Route><Route path="*" element={<Navigate to={home} replace/>}/></Routes>;
}
export default function App(){return <BrowserRouter basename={import.meta.env.BASE_URL}><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>;}
