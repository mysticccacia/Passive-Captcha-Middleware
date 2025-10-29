import React, { useState } from 'react';
 import PassiveMonitor from '../components/PassiveMonitor';
 export default function Login(){
 const [email, setEmail] = useState('');
 const [pass, setPass] = useState('');
 const [resp, setResp] = useState(null);
 async function submit(e){
 e.preventDefault();
 try {
 const res = await fetch('http://localhost:3000/api/login', {
 method: 'POST', headers: {'content-type':'application/json'}, body:
 JSON.stringify({ email, pass }) , credentials: 'include'
 });
 const data = await res.json();
 setResp({ status: res.status, data });
 } catch (err) { setResp({ error: err.message }); }
 }
 return (
 <PassiveMonitor>
 <form onSubmit={submit} style={{maxWidth:420}}>
 <div><label>Email</label><input value={email}
 onChange={e=>setEmail(e.target.value)} /></div>
 <div><label>Password</label><input value={pass}
 onChange={e=>setPass(e.target.value)} type="password" /></div>
 <button type="submit">Login</button>
 </form>
 <div style={{marginTop:20}}>
 {resp && <pre>{JSON.stringify(resp, null, 2)}</pre>}
 </div>
 </PassiveMonitor>
 );
 }