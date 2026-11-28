import {useEffect,useState} from "react";
import {api} from "../lib/api";
interface User{id:string;_id:string;name:string;email:string;role:string;status:string;}
export default function AdminUsersPage(){
 const [users,setUsers]=useState<User[]>([]);const [error,setError]=useState("");
 const load=()=>api<{items:User[]}>("/admin/users").then(r=>setUsers(r.items)).catch(e=>setError(e.message));
 useEffect(()=>{load();},[]);
 async function update(id:string,field:"role"|"status",value:string){try{await api(`/admin/users/${id}/${field}`,{method:"PATCH",body:JSON.stringify({[field]:value})});await load();}catch(e){setError(e instanceof Error?e.message:"Update failed");}}
 return <div className="catalogue-page"><div className="page-heading"><div><p className="eyebrow">ADMINISTRATION</p><h1>Manage users</h1><p>Review accounts and manage platform access.</p></div></div>{error&&<p className="form-error">{error}</p>}<div className="glass-panel admin-table-wrap"><table className="admin-table"><thead><tr><th>User</th><th>Role</th><th>Status</th><th>Access</th></tr></thead><tbody>{users.map(u=><tr key={u._id}><td><strong>{u.name}</strong><small>{u.email}</small></td><td><select value={u.role} onChange={e=>update(u._id,"role",e.target.value)}><option value="student">Student</option><option value="instructor">Instructor</option><option value="admin">Admin</option></select></td><td><span className={`tag ${u.status==="active"?"tag-mint":"tag-violet"}`}>{u.status}</span></td><td><select value={u.status} onChange={e=>update(u._id,"status",e.target.value)}><option value="active">Active</option><option value="pending">Pending</option><option value="suspended">Suspended</option></select></td></tr>)}</tbody></table>{users.length===0&&!error&&<p className="empty-table">No users found.</p>}</div></div>;
}
