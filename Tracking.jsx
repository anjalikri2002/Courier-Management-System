import React, {useState, useEffect} from "react";
import { useSearchParams } from "react-router-dom";

export default function Tracking(){
  const [status,setStatus] = useState(null);
  const [params] = useSearchParams();
  const initial = params.get("tid") || "";
  const [tid,setTid] = useState(initial);

  useEffect(()=> {
    if(initial) fetchStatus(initial);
  },[initial]);

  function fetchStatus(id){
    const list = JSON.parse(localStorage.getItem("cms_parcels") || "[]");
    const found = list.find(p => p.id === id);
    setStatus(found || {notfound:true});
  }

  return (
    <section className="main-container">
      <div className="card" style={{maxWidth:800, margin:"auto"}}>
        <h2>Track Parcel</h2>
        <form onSubmit={(e)=>{e.preventDefault(); fetchStatus(tid);}}>
          <div className="track-input">
            <input className="input" value={tid} onChange={e=>setTid(e.target.value)} placeholder="Enter tracking ID" />
            <button className="btn-primary">Track</button>
          </div>
        </form>

        <div style={{marginTop:16}}>
          {!status && <p className="small">Enter a tracking ID to view status</p>}
          {status && status.notfound && <p>No parcel found for <strong>{tid}</strong></p>}
          {status && !status.notfound && (
            <>
              <h3>Current Status: {status.status}</h3>
              <div className="timeline" aria-live="polite">
                <div className="timeline-item"><span className="timeline-dot" /> <div><b>Order Placed</b><div className="small">{new Date(status.date).toLocaleString()}</div></div></div>
                {/* Additional timeline events can be displayed if present */}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
