"use strict";
const Model = (() => {
 function num(v, min=0, positive=false, integer=false) {
   if(!['string','number'].includes(typeof v)||String(v).trim()==='')throw Error('input');
   const x=Number(v);
   if(!Number.isFinite(x)||x<min||(positive&&x===0)||(integer&&!Number.isInteger(x))||x>1e9)throw Error('input');
   return x;
 }
 const pos=v=>num(v,0,true), count=v=>num(v,0,false,true);
 const up=x=>Math.ceil(x-8*Number.EPSILON*Math.max(1,Math.abs(x)));
 function cost(s){
   const price=pos(s.price),units=count(s.units),invest=num(s.invest);
   const common=['fee','ads','tax','loss'].reduce((a,k)=>a+num(s[k]),0);
   const plan=k=>{const parts=['make','pack','ship'].map(n=>num(s[k+n])),base=parts.reduce((a,b)=>a+b,0),total=base+common,profit=price-total;return {parts,base,total,profit,margin:100*profit/price}};
   const a=plan('a'),b=plan('b'),delta=a.total-b.total;
   return {a,b,delta,percent:a.base?100*delta/a.base:null,annual:delta*units,payback:delta>0?up(invest/delta):null,breakEven:b.profit>0?up(invest/b.profit):null};
 }
 function freight(s,k){
   const dims=['l','w','h'].map(n=>pos(s[k+n])),vol=dims.reduce((a,b)=>a*b,1),dim=vol/pos(s.div),step=pos(s.step);
   const bill=up(Math.max(pos(s.weight),dim,num(s.min))/step)*step;
   return {vol,dim,bill,cost:bill*pos(s.rate)+num(s.fixed),dims};
 }
 function reverse(s){
   const cur=freight(s,'q'), price=pos(s.price),margin=num(s.target);if(margin>100)throw Error('input');
   const other=['bpack','fee','ads','tax','loss'].reduce((a,k)=>a+num(s[k]),0);
   const limit=price*(1-margin/100),budget=limit-other-num(s.bmake),gap=budget-cur.cost;
   const ticks=(budget-num(s.fixed))/pos(s.rate)/pos(s.step);
   const cap=Math.floor(ticks+8*Number.EPSILON*Math.max(1,Math.abs(ticks)))*pos(s.step);
   const feasible=cap>0&&cap+1e-10>=Math.max(pos(s.weight),num(s.min));
   return {budget,gap,feasible,cap:feasible?cap:null,vol:feasible?cap*pos(s.div):null,height:feasible?cap*pos(s.div)/cur.dims[0]/cur.dims[1]:null,production:limit-other-cur.cost,achieved:100*(price-other-num(s.bmake)-cur.cost)/price};
 }
 function impact(s){
   const mass=['ma','mb'].every(k=>String(s[k]??'').trim()!==''),diff=mass?num(s.ma)-num(s.mb):null;
   const emissions=mass&&s.mode&&String(s.km??'').trim()&&String(s.factor??'').trim()?diff/1e6*pos(s.km)*num(s.factor)*count(s.qty):null;
   const returns=['ra','rb'].every(k=>String(s[k]??'').trim()!=='');let avoided=null;
   if(returns){let a=num(s.ra),b=num(s.rb);if(a>100||b>100)throw Error('input');avoided=(a-b)/100*count(s.qty)}
   return {diff,emissions,avoided};
 }
 return {num,pos,count,cost,freight,reverse,impact};
})();
if(typeof module!=='undefined')module.exports=Model;