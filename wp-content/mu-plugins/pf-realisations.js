(function(){
var root=document.getElementById('pfx'); if(!root||root.dataset.ready) return; root.dataset.ready=1;
var U='/wp-content/uploads/';
var P=[
 {f:'dev',cat:'Développement web',t:'Guitar Tracker',url:'https://trackerguitar.netlify.app',s:'Suivi des sessions de guitare, vibe codé avec Devin.',
  d:'Application web de suivi des sessions de guitare, vibe codée avec Devin. L’interface est en HTML et CSS, et les comptes utilisateurs et leurs données sont gérés avec une base Supabase.',
  tags:['Devin','HTML / CSS','Supabase'],img:[[U+'2026/10/Copilot_20261008_235954.png','Capture de Guitar Tracker : ajout d’une session et tableau des utilisateurs']]},
 {f:'dev',cat:'Développement assisté par IA',t:'Miratia',url:'https://miratia.vercel.app/',s:'Suivi d’habitudes gamifié, développé avec Claude Code.',
  d:'Application web de suivi d’habitudes gamifiée : tâches quotidiennes et hebdomadaires, points et niveaux. J’ai d’abord rédigé un cahier des charges complet, puis développé l’application avec Claude Code.',
  tags:['Claude Code','Cahier des charges'],contain:true,
  img:[[U+'2026/11/miratia-niveau.webp','Tableau de bord de Miratia : niveau et progression'],[U+'2026/11/miratia-accueil.webp','Écran d’accueil de Miratia'],[U+'2026/11/miratia-ecran-demarrage.webp','Écran de démarrage de Miratia']]},
 {f:'dev',cat:'Développement web',t:'Site vitrine MSE',s:'Prototype WordPress pour une entreprise d’import.',
  d:'Prototype de site vitrine WordPress pour une entreprise d’import d’équipements industriels à Madagascar, pensé pour le référencement. Réalisé pendant mon stage chez MSE.',
  tags:['WordPress','SEO','Besoin client réel'],img:[[U+'2026/10/Copilot_20261009_001810.png','Capture du site MVP : page catalogue']]},
 {f:'dev',cat:'Développement assisté par IA',t:'Sol et Luna',url:'https://miratia.itch.io/the-smq',pw:'smq1234',s:'RPG 2D sous Godot, piloté par un agent IA.',
  d:'Jeu vidéo RPG 2D développé sous Godot en équipe de trois. Le développement passe entièrement par un agent IA (Claude Code), encadré par une documentation de projet : PRD, plan de développement et consignes pour l’agent.',
  tags:['Godot','Claude Code','Documentation'],
  img:[[U+'2026/11/sol-et-luna-salle-du-trone.webp','Sol et Luna : salle du trône'],[U+'2026/11/sol-et-luna-couronne.webp','Sol et Luna : découverte de la couronne'],[U+'2026/11/sol-et-luna-entree-chateau.webp','Sol et Luna : entrée du château']]},
 {f:'design',cat:'Design',t:'Identités visuelles',s:'Logos FinnFleur et Mobidik.',
  d:'Logos créés pour différents projets, dont FinnFleur et Mobidik.',
  tags:['Illustrator','Identité visuelle'],contain:true,
  img:[[U+'2026/11/logo-finnfleur.webp','Logo FinnFleur'],[U+'2026/11/logo-mobidik.webp','Logo Mobidik']]},
 {f:'design',cat:'Design',t:'Cartes de visite',s:'Carte recto-verso pour Aurora Vision.',
  d:'Carte de visite pour Aurora Vision : une face avec le logo, une face avec les coordonnées et un QR code.',
  tags:['Photoshop','Illustrator','Mise en page'],
  img:[[U+'2026/11/carte-visite-aurora-vision-infos.webp','Carte de visite Aurora Vision, face coordonnées'],[U+'2026/11/carte-visite-aurora-vision-logo.webp','Carte de visite Aurora Vision, face logo']]}
];
var st=document.createElement('style');st.textContent='#pfx .pfx-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}#pfx a.pfx-live{display:inline-block;font-size:14px;text-decoration:none;padding:9px 19px;border-radius:999px;border:1px solid #313131;color:#313131!important;background:transparent}#pfx a.pfx-live:hover{background:#313131;color:#fffcf6!important}#pfx .pfx-pw{font-size:13px;color:rgba(49,49,49,.75);margin:10px 0 0}#pfx .pfx-pw code{background:#f3ede2;padding:2px 7px;border-radius:6px;font-size:13px}';root.appendChild(st);
var dlgLink=root.querySelector('.pfx-link'),acts=document.createElement('div');acts.className='pfx-actions';dlgLink.parentNode.insertBefore(acts,dlgLink);
var live=document.createElement('a');live.className='pfx-live';live.target='_blank';live.rel='noopener';live.textContent='Voir le projet en ligne \u2197';acts.appendChild(live);acts.appendChild(dlgLink);
var pwNote=document.createElement('p');pwNote.className='pfx-pw';acts.parentNode.insertBefore(pwNote,acts.nextSibling);
var track=root.querySelector('.pfx-track'),dots=root.querySelector('.pfx-dots'),dlg=root.querySelector('.pfx-dlg');
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
P.forEach(function(p,i){
  var b=document.createElement('button');b.type='button';b.className='pfx-card';b.dataset.f=p.f;b.dataset.i=i;
  b.setAttribute('aria-label',p.t+' : voir le détail');
  b.innerHTML='<div class="pfx-media'+(p.contain?' contain':'')+'"><img loading="lazy" src="'+p.img[0][0]+'" alt="'+esc(p.img[0][1])+'"></div><div class="pfx-meta"><div class="pfx-cat">'+p.cat+'</div><div class="pfx-title">'+p.t+'</div><p class="pfx-sub">'+p.s+'</p><span class="pfx-more">Découvrir <span aria-hidden="true">→</span></span></div>';
  b.addEventListener('click',function(){open(i)});track.appendChild(b);
});
function cards(){return [].slice.call(track.children).filter(function(c){return !c.hidden})}
function step(){var c=cards();return c.length>1?c[1].offsetLeft-c[0].offsetLeft:track.clientWidth}
function pages(){var c=cards(),per=Math.max(1,Math.round(track.clientWidth/step()));return Math.max(1,c.length-per+1)}
function cur(){return Math.round(track.scrollLeft/step())}
function go(n){var max=pages();n=(n+max)%max;track.scrollTo({left:n*step()})}
function drawDots(){dots.innerHTML='';for(var i=0;i<pages();i++){(function(i){var d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Aller au projet '+(i+1));d.addEventListener('click',function(){go(i);hold()});dots.appendChild(d)})(i)}mark()}
function mark(){var c=cur();[].forEach.call(dots.children,function(d,i){d.setAttribute('aria-current',i===c?'true':'false')})}
track.addEventListener('scroll',function(){window.requestAnimationFrame(mark)},{passive:true});
root.querySelectorAll('.pfx-nav button').forEach(function(b){b.addEventListener('click',function(){go(cur()+ +b.dataset.dir);hold()})});
root.querySelectorAll('.pfx-filters button').forEach(function(b){b.addEventListener('click',function(){
  root.querySelectorAll('.pfx-filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
  [].forEach.call(track.children,function(c){c.hidden=!(b.dataset.f==='all'||c.dataset.f===b.dataset.f)});
  track.scrollLeft=0;drawDots();hold()})});
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,paused=false,timer,resume;
function tick(){if(!paused&&!reduce&&!document.hidden&&!dlg.open&&pages()>1) go(cur()+1)}
function start(){clearInterval(timer);timer=setInterval(tick,4500)}
function hold(){paused=true;clearTimeout(resume);resume=setTimeout(function(){paused=false},8000)}
root.addEventListener('mouseenter',function(){paused=true});root.addEventListener('mouseleave',function(){paused=false});
root.addEventListener('focusin',function(){paused=true});root.addEventListener('focusout',function(){paused=false});
track.addEventListener('touchstart',hold,{passive:true});
var main=dlg.querySelector('.pfx-gal-main img'),th=dlg.querySelector('.pfx-thumbs'),last;
function show(p,k){main.src=p.img[k][0];main.alt=p.img[k][1];[].forEach.call(th.children,function(t,j){t.setAttribute('aria-current',j===k?'true':'false')})}
function open(i){var p=P[i];last=document.activeElement;
  dlg.querySelector('.pfx-cat').textContent=p.cat;dlg.querySelector('h3').textContent=p.t;dlg.querySelector('.pfx-body p').textContent=p.d;
  dlg.querySelector('.pfx-tags').innerHTML=p.tags.map(function(t){return '<li>'+esc(t)+'</li>'}).join('');
  th.innerHTML='';th.style.display=p.img.length>1?'flex':'none';
  p.img.forEach(function(im,k){var t=document.createElement('button');t.type='button';t.setAttribute('aria-label','Image '+(k+1));t.innerHTML='<img src="'+im[0]+'" alt="">';t.addEventListener('click',function(){show(p,k)});th.appendChild(t)});
  if(p.url){live.href=p.url;live.style.display='';}else{live.style.display='none';}
  if(p.pw){pwNote.innerHTML='Page protégée, mot de passe : <code>'+esc(p.pw)+'</code>';pwNote.style.display='';}else{pwNote.style.display='none';}
  show(p,0);dlg.showModal();}
dlg.querySelector('.pfx-close').addEventListener('click',function(){dlg.close()});
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
dlg.addEventListener('close',function(){if(last)last.focus()});
window.addEventListener('resize',drawDots);
drawDots();start();
})();
