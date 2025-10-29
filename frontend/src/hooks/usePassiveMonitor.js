 import { useEffect, useRef, useState } from 'react';
 export function usePassiveMonitor(sessionId) {
 const bufferRef = useRef([]);
 const [score, setScore] = useState(null);
 useEffect(() => {
 if (!sessionId) return;
 let timer = null;
 function pushEvent(ev) {
 bufferRef.current.push(ev);
 // cap buffer
 if (bufferRef.current.length > 500) bufferRef.current.shift();
 }
 function onMouseMove(e) {
 pushEvent({ t: Date.now(), type: 'm', x: e.clientX, y: e.clientY });
 }
 function onKeyDown(e) {
 pushEvent({ t: Date.now(), type: 'k' });
 }
 function onScroll(e) {
 pushEvent({ t: Date.now(), type: 's' });
 }
 window.addEventListener('mousemove', onMouseMove);
 window.addEventListener('keydown', onKeyDown);
 window.addEventListener('scroll', onScroll);
 async function sendBatch() {
 if (bufferRef.current.length === 0) return;
 const payload = { sessionId, events: bufferRef.current.splice(0) };
 try {
 const r = await fetch('http://localhost:3000/api/passive/events', {
 method: 'POST', headers: {'content-type':'application/json'}, body:
 JSON.stringify(payload)
 });
 const data = await r.json();
 if (data.score !== undefined) setScore(data.score);
 } catch (e) {
 9
// ignore
 }
 }
 timer = setInterval(sendBatch, 2500);
 return () => {
 window.removeEventListener('mousemove', onMouseMove);
 window.removeEventListener('keydown', onKeyDown);
 window.removeEventListener('scroll', onScroll);
 clearInterval(timer);
 };
 }, [sessionId]);
 return { score };
 }