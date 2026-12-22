(() => {
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));}
 const ids=['car','hotel','camp'];
 const budget=document.getElementById('budget');
 const verdict=document.getElementById('budgetVerdict');
 function update(){
  if(!budget)return;
  const b=Math.max(0,Number(budget.value)||0);
  const costs=ids.map(id=>({id,cost:Math.max(0,Number(document.getElementById(id+'Cost')?.value)||0)}));
  costs.forEach(({id,cost})=>{const out=document.getElementById(id+'Remain');if(!out)return;const diff=b-cost;out.textContent=diff>=0?'€'+diff.toFixed(0)+' left':'€'+Math.abs(diff).toFixed(0)+' over';});
  if(verdict){
   const lowest=costs.reduce((a,x)=>x.cost<a.cost?x:a);
   const names={car:'DRIVE',hotel:'STAY',camp:'CAMP'};
   verdict.textContent='Budget referee: '+names[lowest.id]+' has the lowest figure entered (€'+lowest.cost.toFixed(0)+') so far. But hold the victory dance—this is not a complete trip cost yet.';
  }
 }
 ['budget',...ids.map(id=>id+'Cost')].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('input',update);});
 update();
})();