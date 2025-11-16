import React, {useEffect, useState} from "react";
import DashboardCard from "../components/DashboardCard";

export default function AdminDashboard(){
  const [parcels, setParcels] = useState([]);
  useEffect(()=> setParcels(JSON.parse(localStorage.getItem("cms_parcels") || "[]")), []);
  const total = parcels.length;
  const delivered = parcels.filter(p=> p.status === "Delivered").length;
  const inTransit = parcels.filter(p=> p.status === "In Transit").length;

  return (
    <section className="main-container">
      <h2>Admin Dashboard</h2>
      <div className="grid grid-3" style={{marginTop:16}}>
        <DashboardCard title="Total Parcels" value={total} small="All time" />
        <DashboardCard title="Delivered" value={delivered} small="Completed deliveries" />
        <DashboardCard title="In Transit" value={inTransit} small="On the way" />
      </div>

      <div style={{marginTop:20}} className="card">
        <h3>Recent Parcels</h3>
        <table className="table">
          <thead><tr><th>ID</th><th>Sender</th><th>Receiver</th><th>Status</th></tr></thead>
          <tbody>
            {parcels.slice(0,8).map(p=> (
              <tr key={p.id}><td>{p.id}</td><td>{p.sender}</td><td>{p.receiver}</td><td>{p.status}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
