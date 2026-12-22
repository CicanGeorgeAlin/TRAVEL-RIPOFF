(() => {
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));}
 const ids=['car','hotel','camp'];
 const budget=document.getElementById('budget');
 function update(){if(!budget)return;const b=Math.max(0,Number(budget.value)||0);ids.forEach(id=>{const field=document.getElementById(id+'Cost'),out=document.getElementById(id+'Remain');if(!field||!out)return;const cost=Math.max(0,Number(field.value)||0),diff=b-cost;out.textContent=diff>=0?'€'+diff.toFixed(0)+' left':'€'+Math.abs(diff).toFixed(0)+' over';});}
 ['budget',...ids.map(id=>id+'Cost')].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('input',update);});update();
})();