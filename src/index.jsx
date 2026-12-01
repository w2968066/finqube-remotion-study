import React from 'react';
import {AbsoluteFill,Audio,Composition,registerRoot,staticFile,useCurrentFrame} from 'remotion';
import {Dashboard,Widget} from './Finance';
import './style.css';

const lime='#cffb67',white='#fafff2',ink='#052b1d';
const clamp=(x)=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const ramp=(t,a,b)=>ease((t-a)/(b-a));
function Float({x,y,scale=1,angle=0,tilt=0,children,opacity=1}){
 return <div style={{position:'absolute',left:x,top:y,transform:'translate(-50%,-50%) perspective(1050px) rotateY('+tilt+'deg) rotate('+angle+'deg) scale('+scale+')',opacity}}>{children}</div>
}
function Words({children,color,size=61,angle=0,y=640,scale=1}){
 return <Float x={360} y={y} scale={scale} angle={angle}><div className="type" style={{color,fontSize:size,width:700,textAlign:'center'}}>{children}</div></Float>
}
function Intro({t}) {
 const text=t<1?'Are You a':t<2?'Freelancer':t<3.64?'Creator':t<4.66?'Still Managing':t<5.48?'Finances':'through';
 const light=t<3.64;
 return <><Words color={light?ink:white} scale={.89+.11*ramp(t,0,.34)}><span style={{background:t>=1&&light?'#def9ab':null,padding:'0 32px'}}>{text}</span></Words>
 <Float x={361+115*Math.sin(t*6)} y={640+87*Math.cos(t*6)} angle={t*197}><div style={{height:14,width:light?86:48,background:light?'#b6ff3b':'#e6ff49',borderRadius:10}}/></Float></>
}
function Files({t}){
 return <>{Array.from({length:17},(_,i)=><Float key={i} x={85+(i*173)%595} y={((i*117+(t-6)*345)%1580)-150} scale={.6+(i%4)*.16} angle={i%2?11:-8}><div style={{width:70,height:77,background:'linear-gradient(135deg,#bbffa1,#3cb86e)',borderRadius:14,color:'white',padding:'24px 6px 0',fontSize:24,fontWeight:700,boxShadow:'8px 12px 20px #7cff8744'}}>XLS</div></Float>)}{[0,1,2].map(i=><Float key={i} x={180+i*125} y={(i*470+t*260)%1500-80} angle={-3}><div style={{background:'#eef5e8',borderRadius:16,width:365,padding:'10px 18px',fontSize:16}}>🟢 <b>Client $$$</b><br/>Where is my invoice?</div></Float>)}</>
}
function Funnel({t}){
 const label=t<9.6?'Payments':t<10.98?'Expenses':'Where is my Money ?';
 return <><svg width="720" height="1280" viewBox="0 0 720 1280"><path d="M15 0H705V217L473 443V891L590 1020H130L254 890V443L15 216Z" fill="#d9f9bb" opacity=".13"/><ellipse cx="360" cy="1100" rx="410" ry="240" fill="#cafa70" style={{filter:'blur(26px)'}}/></svg><Words color={white} angle={-8} size={label.length>10?47:63}>{label}</Words>{Array.from({length:12},(_,i)=><Float key={i} x={70+(i*91)%580+18*Math.sin(t*3+i)} y={910+((i*71+(t-8)*120)%325)} angle={i*31+t*23}><div style={{background:'#39c477',color:'white',fontWeight:700,padding:'9px 13px',borderRadius:8}}>$ XLS</div></Float>)}</>
}
const pieces=[['expenses',133,280,.42],['sources',575,316,.75],['transactions',35,829,.68],['payment',728,610,.49],['invoice',565,982,.73]];
function Cards({t,small=1}){return <>{pieces.map(([kind,x,y,s],i)=><Float key={kind} x={360+(x-360)*small+17*Math.sin(t*.8+i)} y={640+(y-640)*small+15*Math.cos(t+i)} scale={s} angle={-6+i*2+2*Math.sin(t+i)} tilt={-12+i*6}><Widget kind={kind}/></Float>)}</>}
function Orbit({t}){
 return <><Words color={lime}>Built For</Words>{['Creators','Freelancers','Designers','Agencies','Consultants','Startups','Writers','Founders','Artists','Developers'].map((v,i)=>{const a=i*2.4+(t-16)*.2;return <Float key={v} x={360+Math.cos(a)*(270+i%3*65)} y={640+Math.sin(a)*(220+i%4*58)} scale={.7+i%4*.12}><div style={{margin:'auto',width:45,height:54,border:'8px solid white',borderRadius:'50%',background:'radial-gradient(at 35% 30%,#eeffbe,#9cc351)'}}/><div style={{textAlign:'center',color:white,fontSize:12,marginTop:5}}>{v}</div></Float>})}</>
}
function Features({t}){
 if(t<24){const isFirst=t<21.92,kind=isFirst?'sources':'transactions';const start=isFirst?19.73:21.92;return <><Cards t={t} small={1.9}/><Words y={isFirst?453:395} color={lime} size={49} angle={-7}>{isFirst?'Track Income':'Organize Transactions'}</Words><Float x={360+12*Math.sin(t*2)} y={650-55*ramp(t,start,start+.45)} scale={1.65-.17*ramp(t,start,start+.5)} angle={isFirst?-2:-6} tilt={-12}><Widget kind={kind}/></Float></>}
 return <><Cards t={t} small={1+.15*Math.sin(t)}/>{t<25.5?<Words color={lime} size={57}>{'Understand\nBusiness'}</Words>:<><Words y={390} color={white}>Simple</Words><Float x={360} y={690} scale={.96} angle={2}><Dashboard light/></Float><Words y={980} color={white}>Workspace</Words></>}</>
}
function Offer({t}){
 if(t<29.65)return <>{['Invoices','Transactions','Clients','Expenses','AI Tools','Dark Mode'].map((v,i)=><Float key={v} x={90+(i%3)*230} y={(i<3?270:1010)+i%3*56+18*Math.sin(t+i)}><span style={{background:'#ecf8d1',padding:'5px 13px',fontSize:16}}>{v}</span></Float>)}<Float x={360} y={700} scale={.88} angle={1}><Dashboard/></Float><Words y={1000} size={53}>The Best Part?</Words></>;
 if(t<32.4)return <>{Array.from({length:14},(_,i)=><Float key={i} x={52+(i*143)%655} y={(i*203+t*74)%1510-100} angle={8*Math.sin(t+i)}><span style={{fontSize:34}}>{['😎','🔥','🤑','😮'][i%4]}</span></Float>)}<Words size={60}>{t<31.35?'Completely\nFREE!!\nto Start':'Until You\nWanna\nUpgrade'}</Words></>;
 return <><Cards t={t} small={1.26}/>{t<35.75?<Words color={lime} size={t<33.5?58:45}>{t<33.5?'That too at':'no monthly Subscription'}</Words>:t<36.95?<Float x={360} y={630}><div style={{background:'white',textAlign:'center',padding:38,borderRadius:14}}>Introductory Price<h1 style={{fontSize:72,color:'#96bf33',margin:14}}>$14.90</h1>One Time Payment<p style={{background:ink,color:white,padding:14}}>Get Premium</p></div></Float>:<Words size={56}>{'∞\nLifetime\nAccess'}</Words>}</>
}
function Film(){const f=useCurrentFrame(),t=f/60;
 const light=t<3.64||(t>=12&&t<15.65)||(t>=27.65&&t<32.4)||t>=36.95;
 const color=light?'#fafef4':'#052c1e',glow=light?'#c9ed955c':'#85b92b42';
 return <AbsoluteFill className="film" style={{background:'radial-gradient(ellipse at '+(30+28*Math.sin(t*.55))+'% '+(25+25*Math.cos(t*.6))+'%, '+glow+', transparent 34%), radial-gradient(at 84% 90%, '+glow+', transparent 40%), '+color}}>
 {t<6.05?<Intro t={t}/>:t<8.29?<Files t={t}/>:t<12?<Funnel t={t}/>:t<15.65?<><Float x={360-292*ramp(t,14.3,15.25)} y={678} scale={.85+.14*ramp(t,12,12.65)} angle={-3+4*ramp(t,12,13.4)} tilt={7}><Dashboard/></Float>{t>14.3&&<Float x={785-185*ramp(t,14.3,15.25)} y={646}><b style={{fontSize:38}}>AI Powered<br/> Finance<br/> Manager</b></Float>}</>:t<19.73?<Orbit t={t}/>:t<27.65?<Features t={t}/>:t<39.04?<Offer t={t}/>:<>
 <div style={{position:'absolute',inset:16,borderRadius:12,background:'white',boxShadow:'0 0 45px #e4f4ce'}}/>
 <Float x={360} y={137}><b style={{fontSize:43,color:'#111'}}><span style={{color:lime}}>ϟ</span> finqube</b></Float>
 <Words y={467} size={54}>Join the Waitlist</Words>
 <Float x={360} y={748} scale={.96} angle={.9}><Dashboard/></Float>
 <Float x={360} y={1023}><span style={{fontSize:21}}>www.finqube.one</span></Float>
 <Float x={360} y={1093} opacity={ramp(t,39.9,40.55)}><div style={{padding:'16px 50px',background:ink,color:'white',borderRadius:6,fontSize:26}}>Join Now</div></Float></>}
 <Audio src={staticFile('score.wav')}/></AbsoluteFill>
}
registerRoot(()=> <Composition id="Finqube" component={Film} width={720} height={1280} fps={60} durationInFrames={2722}/>);
