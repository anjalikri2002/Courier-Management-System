import React from "react";

export default function Profile(){
  const user = JSON.parse(localStorage.getItem("cms_user") || "null");
  if(!user) return <div className="main-container"><p>Please log in.</p></div>;
  return (
    <section className="main-container">
      <div className="card" style={{maxWidth:600, margin:"auto"}}>
        <h2>Profile</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p className="small">Role: {user.isAdmin ? "Admin" : "User"}</p>
      </div>
    </section>
  )
}
