const weeksToRace = Math.max(0, Math.ceil((new Date('2027-10-10') - new Date('2026-12-27')) / 604800000));
document.getElementById('raceWeeks').textContent = `${weeksToRace} semanas de preparação`;

const sessions = [
  ['SEG 21 DEZ','swim','Natação · Técnica','45 min · Drills + 1.600m','45 min','done'],
  ['TER 22 DEZ','run','Corrida · Tempo','55 min · 3 × 8 min Z3','55 min','done'],
  ['QUA 23 DEZ','rest','Descanso','Mobilidade · 20 min','—','done'],
  ['QUI 24 DEZ','bike','Bike · Sweet spot','1h 20m · 3 × 10 min Z3','1h 20m','done'],
  ['SEX 25 DEZ','swim','Natação · Endurance','1h · 2.400m contínuos','1h','done'],
  ['SÁB 26 DEZ','rest','Descanso ativo','Caminhada leve opcional','—','done'],
  ['HOJE · SÁB 27','bike','Bike · Endurance','1h 45m · Z2 · 52 km estimados','1h 45m','planned'],
  ['DOM 28 DEZ','run','Long run','1h 35m · Z2 confortável','1h 35m','planned']
];
const icons = {swim:'≈',bike:'⌁',run:'↗',rest:'☾'};
document.getElementById('weekList').innerHTML = sessions.map(s => `<div class="session"><span class="session-date">${s[0]}</span><span class="session-icon ${s[1]}-icon">${icons[s[1]]}</span><div><h4>${s[2]}</h4><p>${s[3]}</p></div><div class="session-meta"><b>${s[4]}</b><span class="${s[5]}">${s[5] === 'done' ? '✓ Concluído' : '○ Planeado'}</span></div></div>`).join('');

const volumes = [[2,5,2.4],[1.5,6.2,2.1],[2,5.5,2.8],[1.8,7.1,2.4],[2.5,6.5,3],[2.2,7.8,2.6],[2,6.2,2.3],[2,5.1,1.6]];
document.getElementById('volumeChart').innerHTML = volumes.map((v,i) => `<div class="bar-group" data-week="S${i+5}"><i class="bar swim" style="height:${v[0]/14*100}%"></i><i class="bar bike" style="height:${v[1]/14*100}%"></i><i class="bar run" style="height:${v[2]/14*100}%"></i></div>`).join('');
const sleep = [7.2,7.8,6.5,8.1,7.4,7.7,8.3,7.1,7.6,8.0,6.9,7.8,7.6,8.1];
document.getElementById('sleepChart').innerHTML = sleep.map((v,i) => `<div class="sleep-day"><i style="height:${v/9*100}%"></i><span>${i+14}</span></div>`).join('');

function showView(name){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active-view',v.id===name));document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===name));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
document.querySelectorAll('[data-view-jump]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.viewJump)));
document.getElementById('fileInput').addEventListener('change', e => {const file=e.target.files[0]; if(!file)return; document.getElementById('importMessage').textContent=`✓ ${file.name} selecionado. A importação será preparada para ${file.type.includes('json')?'JSON':'CSV'}.`; document.getElementById('dataStatus').textContent='Ficheiro carregado'; localStorage.setItem('patricia_last_file',file.name);});
document.getElementById('requestIntegration').addEventListener('click',()=>{document.getElementById('importMessage').textContent='Vamos preparar a integração Garmin + Amazfit na próxima versão.';showView('data');});
document.querySelectorAll('.mood-buttons button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.mood-buttons button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected')}));
document.querySelector('.save-note').addEventListener('click',e=>{e.target.textContent='Guardado ✓';setTimeout(()=>e.target.textContent='Guardar check-in',1400)});
document.getElementById('themeButton').addEventListener('click',()=>document.body.classList.toggle('warm-mode'));
