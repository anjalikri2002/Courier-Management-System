import React from "react";

export default function DashboardCard({icon, title, value, small}) {
  return (
    <div className="card stat" role="region" aria-label={title}>
      <div style={{marginRight:12}} aria-hidden>{icon}</div>
      <div>
        <h3>{title}</h3>
        <div className="value" style={{fontSize:22,fontWeight:800}}>{value}</div>
        <div className="small">{small}</div>
      </div>
    </div>
  );
}
