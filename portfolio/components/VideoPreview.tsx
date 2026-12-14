'use client';
import {useEffect,useRef,useState} from 'react';
import styles from './FreelancePortfolio.module.css';
export default function VideoPreview({src,poster,label}:{src:string;poster?:string;label:string}){
 const ref=useRef<HTMLVideoElement>(null);const [failed,setFailed]=useState(false);const [paused,setPaused]=useState(false);
 useEffect(()=>{const v=ref.current;if(!v||failed||paused)return;
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');
 const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting&&!media.matches){v.play().catch(()=>{});}else v.pause();},{threshold:.45});
 io.observe(v);const stop=()=>{if(media.matches)v.pause();};media.addEventListener('change',stop);return()=>{io.disconnect();media.removeEventListener('change',stop);v.pause();};},[failed,paused]);
 return <div className={styles.previewFrame}>{failed?<>{poster?<img src={poster} alt={label}/>:<span>Video unavailable</span>}</>:<video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" onError={()=>setFailed(true)} aria-label={label}/>}
 {!failed&&<button type="button" className={styles.previewToggle} onClick={()=>{const v=ref.current;if(!v)return;if(v.paused){setPaused(false);v.play().catch(()=>{});}else{setPaused(true);v.pause();}}} aria-label={'Play or pause '+label}>Play / pause</button>}</div>;
}
