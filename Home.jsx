import React, {useState} from "react";
import { useNavigate } from "react-router-dom";

export default function Home(){
  const [tid,setTid] = useState("");
  const nav = useNavigate();

  const onTrack = (e)=>{
    e.preventDefault();
    if(!tid) return;
    nav("/tracking?tid="+encodeURIComponent(tid));
  };

  return (
    <section className="main-container">
      <div className="hero card">
        <div className="left">
          <h1>Fast. Secure. Reliable Courier Delivery</h1>
          <p className="small">Book, track and manage parcels with a modern interface built for scale.</p>
          <div style={{marginTop:14}} className="flex">
            <button className="btn-primary" onClick={()=>nav("/booking")}>Book Parcel</button>
            <button className="btn" onClick={()=>nav("/tracking")}>Track Parcel</button>
          </div>
        </div>

        <div className="right card">
          <h3>Quick Track</h3>
          <form onSubmit={onTrack} className="track-input" aria-label="Quick Track">
            <input className="input" value={tid} onChange={e=>setTid(e.target.value)} placeholder="Enter tracking ID"/>
            <button className="btn-primary" type="submit">Track</button>
          </form>
        </div>
      </div>

      <div className="grid grid-3" style={{marginTop:18}}>
        <div className="card">
          <h3>Why CourierPro</h3>
          <p className="small">Transparent tracking, optimized routes, and reliable delivery times.</p>
        </div>
        <div className="card">
          <h3>Fast Delivery</h3>
          <p className="small">Delivery windows and live updates keep customers informed.</p>
        </div>
        <div className="card">
          <h3>Secure Handling</h3>
          <p className="small">Packages tracked end-to-end with secure chain-of-custody.</p>
        </div>
      </div>
    </section>
  );
}
