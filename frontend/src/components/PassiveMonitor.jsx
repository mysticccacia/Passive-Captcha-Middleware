 import React, { useEffect, useState } from 'react';
 import { createSession } from '../utils/session';
 import { usePassiveMonitor } from '../hooks/usePassiveMonitor';
 export default function PassiveMonitor({ children }){
 const [sessionId, setSessionId] = useState(null);
 const { score } = usePassiveMonitor(sessionId);
 useEffect(() => {
 (async ()=>{
 const sid = await createSession();
 // store as cookie for backend middleware
 document.cookie = `__pc_sid=${sid}; path=/`;
 setSessionId(sid);
 })();
 }, []);
 return (
 <div>
 {/* debug panel */}
 <div style={{position:'fixed', right:10, top:10, background:'#fff',
 padding:8, border:'1px solid #ddd'}}>
 <div style={{fontSize:12}}>Passive Captcha Debug</div>
 <div>session: {sessionId || '...'}</div>
 <div>score: {score ?? '...'}</div>
 </div>
 {children}
</div>
 );
 }