'use client';
import {useEffect,useRef,useState} from 'react';
import styles from './FreelancePortfolio.module.css';
export default function VideoPreview({src,poster,label}:{src:string;poster?:string;label:string}){
 const ref=useRef<HTMLVideoElement>(null);const [failed,setFailed]=useState(false);const [playing,setPlaying]=useState(false);const manual=useRef(false);
 useEffect(()=>{const v=ref.current;if(!v)return;const media=window.matchMedia('(prefers-reduced-motion: reduce)');
 const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting&&!media.matches&&!manual.current){v.muted=true;v.play().catch(()=>{});}else if(!entry.isIntersecting)v.pause();},{threshold:.2});io.observe(v);
 const change=()=>{if(media.matches)v.pause();};media.addEventListener('change',change);return()=>{io.disconnect();media.removeEventListener('change',change);v.pause();};},[src]);
 function toggle(){const v=ref.current;if(!v)return;manual.current=true;if(v.paused){if(failed){setFailed(false);v.load();}v.play().catch(()=>{});}else v.pause();}
 return <div className={styles.previewFrame}><video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setFailed(true)} onLoadedData={()=>setFailed(false)} aria-label={label}/><button type="button" className={styles.previewToggle} onClick={toggle} aria-label={(playing?'Pause ':'Play ')+label}>{failed?'Retry ↻':playing?'Ⅱ':'▶'}</button>{failed&&<a className={styles.videoFallback} href={src} target="_blank" rel="noopener noreferrer">Open recording ↗</a>}</div>;
}
