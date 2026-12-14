'use client';
import {useEffect,useRef,useState} from 'react';
import styles from './Multiverse.module.css';
export default function Multiverse({available}:{available:boolean}){
 const host=useRef<HTMLDivElement>(null);const [state,setState]=useState(available?'loading':'missing');
 useEffect(()=>{if(!available||!host.current)return;let cancelled=false;let cleanup:(()=>void)|undefined;
 import('./multiverse-scene.js').then(({mountMultiverse})=>{if(cancelled||!host.current)return;cleanup=mountMultiverse(host.current,()=>{if(!cancelled)setState('ready');},()=>{if(!cancelled)setState('error');});}).catch(()=>{if(!cancelled)setState('error');});
 return()=>{cancelled=true;cleanup?.();};
 },[available]);
 return <div className={styles.universe} data-state={state} aria-hidden="true"><div className={styles.grid}/><div className={styles.halo}/><div className={styles.host} ref={host}/>{state!=='ready'&&<div className={styles.fallback}><div className={styles.rings}/><span>✳</span><small>{state==='loading'?'INITIALISING DIGITAL WORLD':'ART / ENGINEERING / DIGITAL WORLDS'}</small></div>}<div className={styles.hud}><span>WORLD 01 / WONDER</span><span>● DIGITAL LAB</span></div></div>;
}
