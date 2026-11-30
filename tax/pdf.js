(function(root){'use strict';
const navy='#022135',gold='#9B8A5F',muted='#64748B',bg='#FAFAF7',line='#E4E6E2';
const num=n=>Number(n).toLocaleString('th-TH',{maximumFractionDigits:2}),money=n=>num(n)+' บาท';
function lines(s){const r=s.result,p=s.plan;return['Money in Law - Tax Health Check','รายได้ทั้งปี '+money(r.gross),'เงินได้สุทธิ '+money(r.net),'สิทธิลดหย่อนและยกเว้น '+money(r.deductions.total),'ฐานภาษีสูงสุด '+num(r.marginalRate*100)+'%','ภาษีก่อนวางแผน '+money(r.annualTax),...(p?['ภาษีหลังวางแผน '+money(p.after.annualTax),'ประหยัดภาษีรวม '+money(p.taxSaving),'งบจำลองรวม '+money(p.spend)]:['ยังไม่ได้จำลองแผนเพิ่มเติม'])];}
function definition(s){const r=s.result,p=s.plan,ready=s.ready,after=p?p.after.annualTax:r.annualTax,saving=p?p.taxSaving:0,content=[];
const text=(t,x,y,size=10,color=navy,width=530,extra={})=>content.push({text:String(t),absolutePosition:{x,y},fontSize:size,color,width,...extra});
const rect=(x,y,w,h,color,stroke=color)=>content.push({canvas:[{type:'rect',x:0,y:0,w,h,r:10,color,lineColor:stroke}],absolutePosition:{x,y}});
const logo=typeof module!=='undefined'?require('./logo-data.js'):root.MIL_LOGO;
if(logo)content.push({image:logo,width:52,height:52,absolutePosition:{x:32,y:28}});
text('Money in Law',96,30,23,navy);text('FINANCIAL CLARITY, ONE STEP AT A TIME',97,61,8,gold);
content.push({canvas:[{type:'line',x1:0,y1:0,x2:531,y2:0,lineWidth:1,lineColor:line}],absolutePosition:{x:32,y:94}});
text('YOUR TAX SNAPSHOT',32,114,9,gold);text('เห็นภาพภาษีของคุณชัดขึ้น',32,134,25);text('สรุปผลจำลองจากข้อมูลที่คุณระบุ',32,174,10,muted);
function card(label,value,x,color=navy,fill='white'){rect(x,207,169,111,fill,fill==='white'?line:fill);text(label,x+14,222,10,fill===navy?'#E0D1AB':muted,141);text(num(value),x+14,249,String(num(value)).length>12?17:25,color,141);text('บาท',x+14,287,9,fill===navy?'#E0D1AB':muted,141);}
card('ภาษีก่อนวางแผน',r.annualTax,32);card('ภาษีหลังวางแผน',after,213);card('ประหยัดภาษีรวม',saving,394,'white',navy);
text(p?'ภาษีลดลงเท่าไร?':'ภาพรวมภาษีของคุณ',32,344,16);
const max=Math.max(r.annualTax,after,1),barW=340;
for(const [label,value,y,color]of [['ก่อนวางแผน',r.annualTax,383,gold],['หลังวางแผน',after,421,navy]]){text(label,32,y,10,muted,105);rect(142,y+3,barW,15,'#E9ECE9');if(value>0)rect(142,y+3,Math.max(2,barW*value/max),15,color);text(money(value),32,y+17,8,muted,105);}
text('ตัวเลขสำคัญของคุณ',32,472,16);
const items=[['รายได้ทั้งปี',money(r.gross)],['เงินได้สุทธิ',money(r.net)],['สิทธิลดหย่อนและยกเว้น',money(r.deductions.total)],['ฐานภาษีสูงสุด',num(r.marginalRate*100)+'%']];
for(let i=0;i<items.length;i++){const col=i%2,row=Math.floor(i/2),x=32+col*272,y=510+row*56;text(items[i][0],x,y,9,muted,250);text(items[i][1],x,y+16,16,navy,250);}
text('แผนที่คุณลองเลือก',32,637,16);
text(p?'งบจำลองรวม '+money(p.spend):'ยังไม่ได้จำลองงบเพิ่มเติม',32,671,12,navy);
text(p?'เงินจ่ายสุทธิหลังหักผลประหยัดภาษี '+money(p.netCost):'เลือกจำลองประกันและกองทุนบนเว็บไซต์ได้',32,697,10,muted);
if(ready)text('เงินสำรอง '+(ready.months===null?'ยังไม่ได้ประเมิน':num(ready.months)+' เดือน')+'  |  เงินเหลือต่อเดือน '+money(ready.surplus),32,725,10,muted);
content.push({canvas:[{type:'line',x1:0,y1:0,x2:531,y2:0,lineWidth:1,lineColor:line}],absolutePosition:{x:32,y:778}});
text('MONEY IN LAW',32,792,10,gold);text('moneyinlaw.github.io',420,792,9,navy,143);
return{pageSize:'A4',pageMargins:[0,0,0,0],background:{canvas:[{type:'rect',x:0,y:0,w:595.28,h:841.89,color:bg,lineColor:bg}]},defaultStyle:{font:'Thai',fontSize:10,color:navy},info:{title:'Money in Law - Tax Snapshot',author:'Money in Law'},content};
}
const api={lines,definition};if(typeof module!=='undefined')module.exports=api;else root.TaxPDF=api;
})(typeof window!=='undefined'?window:globalThis);

