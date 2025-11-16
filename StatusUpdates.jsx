import React, {useState, useEffect} from "react";

export default function StatusUpdates(){
  const [parcels, setParcels] = useState([]);

  useEffect(()=> {
    setParcels(JSON.parse(localStorage.getItem("cms_parcels") || "[]"));
  },[]);

  const update = (id, value) => {
    const updated = parcels.map(p => p.id === id ? {...p, status: value} : p);
    setParcels(updated);
    localStorage.setItem("cms_parcels", JSON.stringify(updated));
  };

  return (
    <section className="main-container">
      <div className="card">
        <h2>Update Delivery Status</h2>
        <table className="table" aria-label="Parcels table">
          <thead><tr><th>ID</th><th>Receiver</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {parcels.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.receiver}</td>
                <td>{p.status}</td>
                <td>
                  <select value={p.status} onChange={(e)=> update(p.id, e.target.value)}>
                    <option>Order Placed</option>
                    <option>Dispatched</option>
                    <option>In Transit</option>
                    <option>Out for Delivery</option>
                    <option>Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
