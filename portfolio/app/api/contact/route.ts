import {NextResponse} from 'next/server';
export async function POST(request:Request){
 try{
 const raw=await request.text();if(raw.length>16000)return NextResponse.json({error:'Too large'},{status:413});
 const d=JSON.parse(raw);if(!d||typeof d!=='object')return NextResponse.json({error:'Invalid'},{status:400});
 if(d.website)return NextResponse.json({ok:true});
 const get=(k:string,max:number)=>typeof d[k]==='string'?d[k].trim().slice(0,max):'';
 const name=get('name',100),email=get('email',254),message=get('message',4000),service=get('service',100);
 if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||message.length<10||!service||d.consent!=='yes')return NextResponse.json({error:'Invalid enquiry'},{status:400});
 const key=process.env.RESEND_API_KEY,from=process.env.CONTACT_FROM_EMAIL;
 if(!key||!from)return NextResponse.json({error:'Email delivery not configured'},{status:503});
 const result=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({from,to:['radulescuana111@gmail.com'],reply_to:email,subject:'Portfolio project enquiry',text:[['Name',name],['Email',email],['Company',get('company',150)],['Service',service],['Budget',get('budget',100)],['Timeline',get('timeline',40)],['Message',message]].map(([k,v])=>k+': '+v).join('\n')})});
 return NextResponse.json({ok:result.ok},{status:result.ok?200:502});
 }catch{return NextResponse.json({error:'Invalid or unavailable'},{status:400});}
}
