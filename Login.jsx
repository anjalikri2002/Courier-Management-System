import React, {useState} from "react";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [email,setEmail] = useState("");
  const [pw,setPw] = useState("");
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const user = { email, name: email.split("@")[0], isAdmin: email === "admin@example.com" };
    localStorage.setItem("cms_user", JSON.stringify(user));
    nav("/");
  };

  return (
    <section className="main-container">
      <div className="card" style={{maxWidth:420, margin:"auto"}}>
        <h2>Login</h2>
        <form onSubmit={submit}>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required />
          <input className="input" type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Password" required />
          <div className="flex" style={{justifyContent:"space-between", marginTop:8}}>
            <button className="btn-primary" type="submit">Sign In</button>
            <button type="button" className="btn" onClick={()=>nav("/")}>Cancel</button>
          </div>
        </form>
        <p className="small">Use <code>admin@example.com</code> to simulate admin role.</p>
      </div>
    </section>
  );
}
