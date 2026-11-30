'use strict';
window.BetaEvents=(()=>{const counts={},allow=new Set(['tax_open','tax_calculated','plan_viewed','plan_simulated','pdf_download','copy_summary','line_click','form_click','transfer_consent','transfer_import']);return{hit(name){if(allow.has(name))counts[name]=(counts[name]||0)+1;},snapshot(){return {...counts};}};})();
document.addEventListener('click',e=>{const a=e.target.closest('[data-event]');if(a)BetaEvents.hit(a.dataset.event);});

