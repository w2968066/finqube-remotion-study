import React from 'react';

const companies = ['Acme Corp', 'Gamma LLC', 'Beta Studio'];
const money = ['+$50,208', '+$41,831', '+$34,572'];
export function Widget({kind='sources'}) {
  const title={sources:'Top Income Sources',transactions:'Recent Transactions',expenses:'Expense Breakdown',invoice:'Nova Creative',payment:'Payments'}[kind];
  return <section className={'widget '+kind}><div className="wtitle">{title}<small>{kind==='invoice'?'INVOICE':'View All ↗'}</small></div>
    {kind==='expenses'?<><div className="ring"><b>$13,271</b></div>{['Marketing','Tools','Software'].map((v,i)=><p key={v}>●　{v}<span>${[4520,3120,2840][i]}</span></p>)}</>:
    kind==='invoice'?<><h2>Invoice</h2><p>Acme Corp<span>Alex Rivera</span></p><hr/><p>Design services<span>$4,250</span></p><hr/><p>Total due<span>$4,250</span></p></>:
    (kind==='transactions'?['Gamma LLC','Tools','Beta Studio','Marketing','Acme Corp']:companies).map((v,i)=><div className="wrow" key={v}>{v}<span>{kind==='transactions'?['+$4,249','−$145','+$1,956','−$381','+$4,757'][i]:money[i]}</span>{kind==='sources'&&<i style={{width:(98-i*13)+'%'}}/>}</div>)}
  </section>
}
export function Dashboard({light=false}) {
  return <div className={'dash '+(light?'day':'')}><aside><b>ϟ</b><strong>finqube</strong>{['Overview','Transactions','Invoices','Clients','Reports'].map(v=><p key={v}>{v}</p>)}<em>Get</em></aside>
  <main><div className="dtitle">Dashboard <small>Alex Rivera　•</small></div>
  <div className="stats">{['Total Income','Total Expenses','Net Profit'].map((v,i)=><div key={v}>{v}<strong>{['$18,271','$13,271','$5,000'][i]}</strong></div>)}</div>
  <div className="charts"><div>Revenue &amp; Expenses<svg viewBox="0 0 300 140"><path d="M0 119L26 98 51 106 79 62 106 83 133 67 157 78 183 23 207 40 232 11 258 54 282 81 300 69V140H0Z" fill="#a7cb5030"/><path d="M0 119L26 98 51 106 79 62 106 83 133 67 157 78 183 23 207 40 232 11 258 54 282 81 300 69" fill="none" stroke="#a7c560" strokeWidth="1.7"/></svg></div><div>Expenses<div className="ring"><b>$13,271</b></div></div></div>
  <div className="lists">{['Recent Transactions','Top Income Sources'].map(v=><div key={v}>{v}{companies.map(c=><p key={c}>• {c}<span>+$4,250</span></p>)}</div>)}</div></main></div>
}
