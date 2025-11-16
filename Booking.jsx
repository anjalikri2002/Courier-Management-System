import React, {useState} from "react";

export default function Booking(){
  const [form,setForm] = useState({sender:"",receiver:"",pickup:"",delivery:"",weight:""});
  const [confirm,setConfirm] = useState(null);

  const handle = e => setForm({...form,[e.target.name]: e.target.value});
  const submit = e => {
    e.preventDefault();
    const id = "CR"+Math.floor(10000 + Math.random()*90000);
    const list = JSON.parse(localStorage.getItem("cms_parcels") || "[]");
    list.unshift({...form, id, status: "Order Placed", date: new Date().toISOString()});
    localStorage.setItem("cms_parcels", JSON.stringify(list));
    setConfirm(id);
  };

  return (
    <section className="main-container">
      <div className="card" style={{maxWidth:900, margin:"auto"}}>
        <h2>Book Parcel</h2>
        {!confirm ? (
          <form onSubmit={submit}>
            <div className="form-grid">
              <input name="sender" className="input" placeholder="Sender name" onChange={handle} required />
              <input name="receiver" className="input" placeholder="Receiver name" onChange={handle} required />
              <input name="pickup" className="input" placeholder="Pickup address" onChange={handle} required />
              <input name="delivery" className="input" placeholder="Delivery address" onChange={handle} required />
              <input name="weight" className="input" type="number" placeholder="Weight (kg)" onChange={handle} required />
            </div>
            <div style={{marginTop:12}} className="flex">
              <button className="btn-primary" type="submit">Confirm Booking</button>
            </div>
          </form>
        ) : (
          <div>
            <h3>✅ Booking Confirmed</h3>
            <p className="small">Your Tracking ID: <strong>{confirm}</strong></p>
          </div>
        )}
      </div>
    </section>
  );
}
