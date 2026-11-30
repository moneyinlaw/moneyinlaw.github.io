(function(root){'use strict';
const numeric=['children','childrenAlive','adopted','childrenExtra','ownParents','spouseParents','disabledFamily','disabledOther','spouseLife','gpf','teacher','nsf','ltfTransfer','solar','floodHome','floodCar','socialInvestment','specialOther','donationPolitical','donationDouble','donationOrdinary'];
const flags=['familyConfirmed','spouseNoIncome','spouseFullYear','retirementConfirmed','specialConfirmed','donationConfirmed','ltfConfirmed'];
function clean(input,number,R){const d={};for(const k of numeric)d[k]=number(input[k],k);for(const k of flags)d[k]=input[k]===true;
 for(const k of ['children','childrenAlive','adopted','childrenExtra','ownParents','spouseParents','disabledFamily','disabledOther'])if(!Number.isInteger(d[k])||d[k]>100)throw Error('จำนวนคนต้องเป็นจำนวนเต็มไม่เกิน 100');
 if(d.childrenAlive<d.children||d.childrenExtra>d.children)throw Error('จำนวนบุตรที่ใช้สิทธิต้องไม่เกินบุตรชอบด้วยกฎหมายที่มีชีวิต และสิทธิเพิ่มต้องไม่เกินบุตรที่ใช้สิทธิ');
 if(d.ownParents>2||d.spouseParents>2||d.disabledOther>1)throw Error('จำนวนบิดามารดาหรือผู้พิการบุคคลอื่นเกินเกณฑ์');
 if((d.children+d.adopted+d.childrenExtra+d.ownParents+d.spouseParents+d.disabledFamily+d.disabledOther+d.spouseLife>0||d.spouseNoIncome)&&!d.familyConfirmed)throw Error('กรุณายืนยันคุณสมบัติสิทธิครอบครัวและหลักฐานก่อนคำนวณ');
 if((d.spouseParents>0||d.spouseLife>0)&&!(d.spouseNoIncome&&d.spouseFullYear))throw Error('สิทธิบิดามารดาคู่สมรสและประกันชีวิตคู่สมรสในขอบเขตนี้ ต้องเป็นคู่สมรสไม่มีเงินได้และสมรสตลอดปี');
 if((d.gpf+d.teacher+d.nsf)>0&&!d.retirementConfirmed)throw Error('กรุณายืนยันเงินสะสมและคุณสมบัติสมาชิกกองทุน');
 if(d.ltfTransfer>0&&!d.ltfConfirmed)throw Error('กรุณายืนยันการสับเปลี่ยน LTF ตามมาตรการและตรวจหนังสือรับรอง');
 if(d.solar+d.floodHome+d.floodCar+d.socialInvestment>0&&!d.specialConfirmed)throw Error('กรุณายืนยันเงื่อนไขมาตรการพิเศษตามรายละเอียด');
 if(d.donationPolitical+d.donationDouble+d.donationOrdinary>0&&!d.donationConfirmed)throw Error('กรุณายืนยันประเภทเงินบริจาค หน่วยรับบริจาค และหลักฐานที่ใช้สิทธิได้');
 return d;}
function family(d,R){const C=R.extended;const adopted=Math.min(d.adopted,Math.max(0,C.adoptedMax-d.childrenAlive));return{spouse:d.spouseNoIncome?C.spouse:0,children:(d.children+adopted)*C.child+d.childrenExtra*C.childExtra,parents:(d.ownParents+d.spouseParents)*C.parent,disabled:(d.disabledFamily+d.disabledOther)*C.disabled,spouseLife:Math.min(d.spouseLife,C.spouseLife)};}
function special(d,R){const C=R.extended;return{specialOther:d.specialOther,solar:Math.min(d.solar,C.solar),floodHome:Math.min(d.floodHome,C.floodHome),floodCar:Math.min(d.floodCar,C.floodCar),socialInvestment:Math.min(d.socialInvestment,C.socialInvestment),ltfCarry:Math.max(0,Math.min(d.ltfTransfer,C.ltfTotal)-C.ltfFirst)/C.ltfYears};}
function donation(d,base,R){const C=R.extended;const doubled=Math.min(d.donationDouble*2,Math.max(0,base)*C.donationRatio);const ordinary=Math.min(d.donationOrdinary,Math.max(0,base-doubled)*C.donationRatio);return{donationDouble:doubled,donationOrdinary:ordinary};}
const api={numeric,flags,clean,family,special,donation};if(typeof module!=='undefined')module.exports=api;else root.ExtendedRights=api;
})(typeof window!=='undefined'?window:globalThis);
