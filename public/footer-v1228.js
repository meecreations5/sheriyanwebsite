(()=>{
 const narrow=matchMedia('(max-width:767px)');
 function configure(root=document){root.querySelectorAll('.sh1228-footer-col:not([data-sh-footer-ready])').forEach(section=>{section.dataset.shFooterReady='1';section.open=!narrow.matches||section.dataset.shFooterSection==='help';section.querySelector('summary')?.addEventListener('click',e=>{if(!narrow.matches)e.preventDefault();});});}
 const resize=()=>document.querySelectorAll('.sh1228-footer-col').forEach(section=>{section.open=!narrow.matches||section.dataset.shFooterSection==='help';});
 configure();narrow.addEventListener('change',resize);
 new MutationObserver(records=>{for(const record of records)for(const n of record.addedNodes)if(n.nodeType===1){if(n.matches('.sh1228-footer-col'))configure(n.parentElement);else if(n.querySelector('.sh1228-footer-col'))configure(n);}}).observe(document.body,{childList:true,subtree:true});
})();
