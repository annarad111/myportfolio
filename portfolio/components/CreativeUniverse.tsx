'use client';
import {useRef,useState,type PointerEvent} from 'react';
import styles from './CreativeUniverse.module.css';
export type UniverseKind='all'|'web'|'mobile'|'game'|'art'|'ai'|'shop'|'creative';
const objects:Record<string,string[]>={all:['browser','phone','controller','brush','orb','code'],web:['browser','code','orb'],mobile:['phone','orb'],game:['controller','orb','code'],art:['brush','orb','code'],ai:['orb','browser','code'],shop:['browser','phone'],creative:['controller','brush','orb']};
export default function CreativeUniverse({kind='all',compact=false}:{kind?:UniverseKind;compact?:boolean}){
 const ref=useRef<HTMLDivElement>(null);
 const [failed,setFailed]=useState<Record<string,boolean>>({});
 const assets:Record<string,string>={browser:'computer',phone:'mobile',controller:'rocket',brush:'paint-brush',orb:'sphere',code:'cube'};
 function move(e:PointerEvent<HTMLDivElement>){if(e.pointerType==='touch'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();ref.current?.style.setProperty('--tilt-x',((e.clientY-r.top)/r.height-.5)*-13+'deg');ref.current?.style.setProperty('--tilt-y',((e.clientX-r.left)/r.width-.5)*16+'deg');}
 function reset(){ref.current?.style.setProperty('--tilt-x','0deg');ref.current?.style.setProperty('--tilt-y','0deg');}
 return <div ref={ref} className={styles.scene} data-compact={compact} data-kind={kind} aria-hidden="true" onPointerMove={move} onPointerLeave={reset}>
 <div className={styles.space}><div className={styles.ring}/><div className={styles.ringTwo}/><div className={styles.ringThree}/>
 {objects[kind].map((o,i)=><div className={styles.anchor} data-object={o} key={o} style={{'--delay':(-i*1.1)+'s'} as React.CSSProperties}><div className={styles.float}>{!failed[o] ? <img className={styles.asset} src={"https://3dicons.sgp1.cdn.digitaloceanspaces.com/v1/dynamic/gradient/"+assets[o]+"-dynamic-gradient.png"} alt="" decoding="async" onError={()=>setFailed(v=>({...v,[o]:true}))}/> : <>
 {o==='browser'&&<div className={styles.browser}><div className={styles.browserBar}><i/><i/><i/></div><div className={styles.browserBody}><div><b>Make it<br/>matter.</b><i/><i/><em/></div><div className={styles.browserArt}>✳</div></div><div className={styles.browserCards}><i/><i/><i/></div></div>}
 {o==='phone'&&<div className={styles.phone}><div className={styles.notch}/><b>Good<br/>morning.</b><div className={styles.phoneArt}>✿</div><i/><i/><em/></div>}
 {o==='controller'&&<div className={styles.controller}><div className={styles.gripLeft}/><div className={styles.gripRight}/><div className={styles.dpad}/><div className={styles.buttons}><i/><i/><i/><i/></div><div className={styles.sticks}><i/><i/></div></div>}
 {o==='brush'&&<div className={styles.brush}><div className={styles.bristles}/><div className={styles.ferrule}/><div className={styles.handle}/></div>}
 {o==='orb'&&<div className={styles.orb}><div/><i/><b>✳</b></div>}
 {o==='code'&&<div className={styles.code}><b>&lt;/&gt;</b></div>}
 </>}</div></div>)}
 <span className={styles.sparkOne}>✦</span><span className={styles.sparkTwo}>✧</span><span className={styles.sparkThree}>✦</span>
 </div></div>;
}
