'use client';
import {useState,useRef,type FormEvent} from 'react';
import styles from './ProjectBuilder.module.css';
import CreativeUniverse, {type UniverseKind} from './CreativeUniverse';
const options=[
 {name:'Business website',icon:'▤',description:'A distinctive home for your brand',kind:'web'},
 {name:'Landing page',icon:'↗',description:'A focused page for your next launch',kind:'web'},
 {name:'E-commerce',icon:'▦',description:'A beautiful online shop',kind:'shop'},
 {name:'AI / digital product',icon:'✳',description:'An intelligent app or platform',kind:'ai'},
 {name:'Creative / interactive website',icon:'◇',description:'An experience people remember',kind:'creative'},
 {name:'Agency partnership',icon:'∞',description:'An extra creative and technical partner',kind:'web'},
 {name:'Mobile application',icon:'▯',description:'A product designed for life on the go',kind:'mobile'},
 {name:'Other',icon:'＋',description:'Something entirely new',kind:'creative'}
];
const initial={service:'',budget:'',timeline:'',message:'',name:'',email:'',company:'',consent:false,website:''};
export default function ContactForm(){
 const [step,setStep]=useState(0),[data,setData]=useState(initial),[status,setStatus]=useState(''),[busy,setBusy]=useState(false),[sent,setSent]=useState(false);
 const heading=useRef<HTMLHeadingElement>(null);
 const selected=options.find(o=>o.name===data.service);
 const kind=selected?.kind||'web';
 function change<K extends keyof typeof initial>(key:K,value:typeof initial[K]){setData(d=>({...d,[key]:value}));}
 function move(n:number){setStep(n);setStatus('');requestAnimationFrame(()=>heading.current?.focus());}
 const payload=()=>({...data,consent:data.consent?'yes':''});
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(step<2){if(step===0&&!data.service)return;move(step+1);return;}setBusy(true);setStatus('');
 try{const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload())});if(!response.ok)throw Error();setSent(true);setStatus('Thank you! Your enquiry has been sent.');}
 catch{setStatus('Online delivery is unavailable. You can still send your completed brief by email below.');}finally{setBusy(false);}}
 function email(form:HTMLFormElement|null){if(!form?.reportValidity())return;const body=['name','email','company','service','budget','timeline','message'].map(k=>k+': '+String(data[k as keyof typeof data]||'')).join('\n');window.location.href='mailto:radulescuana111@gmail.com?subject='+encodeURIComponent('Project enquiry')+'&body='+encodeURIComponent(body);}
 return <div className={styles.builder}>
 <form className={styles.form} onSubmit={submit}>
 <div className={styles.top}><span>PROJECT BUILDER / 0{step+1}</span><span>0{step+1} — 03</span></div>
 <div className={styles.progress} aria-label={'Step '+(step+1)+' of 3'}>{[0,1,2].map(n=><span key={n} className={n<=step?styles.active:''}/>)}</div>
 {sent?<div className={styles.step}><h3>Thank you.</h3><p>Your project enquiry has been sent.</p><button type="button" className={styles.next} onClick={()=>{setData(initial);setSent(false);move(0);}}>Start another project ↗</button></div>:<>
 <div className={styles.step} key={step}>
 <h3 ref={heading} tabIndex={-1}>{['What shall we create?','Tell me your vision.','Let’s make it happen.'][step]}</h3>
 <p className={styles.sub}>{['Choose the kind of project you have in mind.','A few details help me shape the right proposal.','Leave your details so we can take the next step.'][step]}</p>
 {step===0&&<div className={styles.choices} role="group" aria-label="Project type">{options.map(o=><button type="button" key={o.name} aria-pressed={data.service===o.name} className={data.service===o.name?styles.selected:styles.choice} onClick={()=>change('service',o.name)}><span className={styles.optionIcon}>{o.icon}</span><strong>{o.name}</strong><small>{o.description}</small></button>)}</div>}
 {step===1&&<div className={styles.fields}><label>Estimated budget<select value={data.budget} onChange={e=>change('budget',e.target.value)}><option value="">Not decided yet</option>{['Under €500','€500–1,000','€1,000–2,500','€2,500–5,000','€5,000+'].map(v=><option key={v}>{v}</option>)}</select></label><label>Ideal launch date<input type="date" value={data.timeline} onChange={e=>change('timeline',e.target.value)}/></label><label className={styles.full}>Tell me about your project *<textarea required minLength={10} maxLength={4000} rows={5} value={data.message} onChange={e=>change('message',e.target.value)} placeholder="What would you love to create?"/></label></div>}
 {step===2&&<div className={styles.fields}><label>Your name *<input required maxLength={100} autoComplete="name" value={data.name} onChange={e=>change('name',e.target.value)}/></label><label>Email *<input type="email" required maxLength={254} autoComplete="email" value={data.email} onChange={e=>change('email',e.target.value)}/></label><label className={styles.full}>Company / brand<input maxLength={150} autoComplete="organization" value={data.company} onChange={e=>change('company',e.target.value)}/></label><label className={styles.honey} aria-hidden="true">Leave blank<input tabIndex={-1} autoComplete="off" value={data.website} onChange={e=>change('website',e.target.value)}/></label><label className={styles.consent}><input type="checkbox" required checked={data.consent} onChange={e=>change('consent',e.target.checked)}/> I agree to be contacted about this enquiry.</label><div className={styles.summary}>YOUR BRIEF <strong>{data.service}</strong><span>{data.budget||'Budget to be discussed'}</span></div></div>}
 </div>
 <div className={styles.actions}>{step>0&&<button type="button" className={styles.back} disabled={busy} onClick={()=>move(step-1)}>← Back</button>}<button type="submit" className={styles.next} disabled={busy||(step===0&&!data.service)}>{busy?'Sending…':step===2?'Send enquiry ↗':'Continue →'}</button>{step===2&&<button type="button" className={styles.back} disabled={busy} onClick={e=>email(e.currentTarget.form)}>Send via email instead</button>}</div>
 </>}
 <p role="status" aria-live="polite" className={styles.status}>{status}</p>
 </form>
 <aside className={styles.visual} aria-label="Illustrative project concept preview">
 <div className={styles.visualTop}><span><i/> LIVE CONCEPT</span><span>0{step+1} / 03</span></div>
 <div className={styles.canvas} data-kind={kind} data-step={step}>
 <div className={styles.orbit}/><div className={styles.orbitTwo}/><div className={styles.universeBackdrop}><CreativeUniverse kind={kind as UniverseKind}/></div>
 <div className={styles.mockup} key={kind}>
 <div className={styles.chrome}><i/><i/><i/><b>{kind==='mobile'?'APP':kind==='ai'?'WORKSPACE':kind==='shop'?'STORE':'YOUR BRAND'}</b></div>
 <div className={styles.mockBody}>
 {kind==='ai'?<><div className={styles.mockSidebar}/><div className={styles.mockContent}><div className={styles.mockTitle}>Intelligence, designed.</div><div className={styles.chart}>{[36,65,48,88,68,95].map((n,i)=><i key={i} style={{height:n+'%'}}/>)}</div><div className={styles.mockLine}/><div className={styles.mockLine}/></div></>:kind==='shop'?<><div className={styles.mockTitle}>Objects of desire.</div><div className={styles.products}>{[0,1,2].map(i=><div key={i}><i/><b/></div>)}</div></>:kind==='creative'?<><div className={styles.creativeStar}>✳</div><div className={styles.mockTitle}>Imagine more.</div></>:kind==='mobile'?<><div className={styles.mockTitle}>Hello.</div><div className={styles.mobileOrb}>✳</div><div className={styles.mockLine}/><div className={styles.mockLine}/><div className={styles.mockButton}/></>:<><div className={styles.mockHero}><div><div className={styles.mockTitle}>Make it<br/>matter.</div><div className={styles.mockLine}/><div className={styles.mockButton}/></div><div className={styles.mockArt}>✳</div></div><div className={styles.products}>{[0,1,2].map(i=><div key={i}><i/><b/></div>)}</div></>}
 </div></div>
 <div className={styles.floatTag}>✳ {['CONCEPT','DESIGN','READY TO CONNECT'][step]}</div>
 </div>
 <div className={styles.visualBottom}><div><span>YOUR PROJECT / IN THE MAKING</span><h3>{selected?.name||'Your next idea.'}</h3><p>From imagination to a digital experience.</p></div><span className={styles.bigArrow}>↗</span></div>
 <div className={styles.milestones}>{['Concept','Design','Connect'].map((v,i)=><span key={v} data-current={i===step}>{v}</span>)}</div>
 </aside></div>;
}
