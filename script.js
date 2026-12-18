
var WA='5542999999999';
var treatments=[
{id:1,cat:'Estética',name:'Lentes de contato dental',img:'estetica.jpg',desc:'Lâminas ultrafinas de porcelana que corrigem forma, cor e pequenas imperfeições com desgaste mínimo do dente natural.',price:1890,unit:'por dente',dur:'2 a 3 sessões',sessions:'Resultado em ~15 dias'},
{id:2,cat:'Estética',name:'Clareamento a laser',img:'clareamento.jpg',desc:'Clareamento profissional em consultório com luz LED, até 8 tons mais branco em uma única sessão, com proteção gengival completa.',price:1190,unit:'sessão completa',dur:'1 sessão de 60 min',sessions:'Manutenção anual'},
{id:3,cat:'Implantes',name:'Implante unitário',img:'implantes.jpg',desc:'Pino de titânio com cirurgia guiada por computador e coroa de porcelana idêntica ao dente natural, em forma e função.',price:3490,unit:'com coroa',dur:'2 a 4 meses',sessions:'Cirurgia de ~40 min'},
{id:4,cat:'Implantes',name:'Prótese protocolo',img:'clinica.jpg',desc:'Arcada completa fixa sobre implantes para quem usa dentadura: volte a mastigar e sorrir com segurança, sem removíveis.',price:18900,unit:'por arcada',dur:'3 a 5 meses',sessions:'Carga imediata*'},
{id:5,cat:'Prevenção',name:'Limpeza + avaliação 3D',img:'prevencao.jpg',desc:'Profilaxia completa com ultrassom, polimento, avaliação com scanner 3D e plano de cuidados personalizado.',price:290,unit:'sessão',dur:'50 min',sessions:'A cada 6 meses'},
{id:6,cat:'Prevenção',name:'Check-up digital completo',img:'sorriso.jpg',desc:'Radiografia panorâmica digital, exame periodontal e mapeamento de cáries iniciais — prevenção antes do problema aparecer.',price:450,unit:'exame completo',dur:'60 min',sessions:'1x ao ano'},
{id:7,cat:'Estética',name:'Harmonização do sorriso',img:'depois.jpg',desc:'Planejamento digital que combina clareamento, contorno gengival e resinas estéticas para equilibrar o sorriso com o rosto.',price:2490,unit:'plano completo',dur:'2 sessões',sessions:'Prévia digital inclusa'},
{id:8,cat:'Implantes',name:'Enxerto ósseo guiado',img:'implantes.jpg',desc:'Reconstrução do osso perdido com biomateriais de última geração, preparando a base ideal para o implante definitivo.',price:2190,unit:'por região',dur:'4 a 6 meses',sessions:'Tomografia inclusa'}
];
var cats=['Todos','Estética','Implantes','Prevenção'],activeCat='Todos',current=null,selTime='';
function money(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})}
var filters=document.getElementById('filters'),grid=document.getElementById('grid');
cats.forEach(function(c){var b=document.createElement('button');b.className='chip'+(c===activeCat?' on':'');b.textContent=c;b.onclick=function(){activeCat=c;render()};filters.appendChild(b)});
function render(){
 Array.prototype.forEach.call(filters.children,function(b){b.classList.toggle('on',b.textContent===activeCat)});
 grid.innerHTML='';
 treatments.filter(function(t){return activeCat==='Todos'||t.cat===activeCat}).forEach(function(t){
  var card=document.createElement('button');card.className='card';
  card.innerHTML='<div class="ph"><img src="'+t.img+'" alt="'+t.name+'"></div><div class="bd"><span class="tag">'+t.cat+'</span><h3>'+t.name+'</h3><p>'+t.desc+'</p><div class="price"><div><small>a partir de</small><b>'+money(t.price)+'</b></div><span class="plus">+</span></div></div>';
  card.onclick=function(){openModal(t)};grid.appendChild(card);
 });
}
render();
var dlg=document.getElementById('dlg');
function openModal(t){current=t;
 document.getElementById('mImg').src=t.img;document.getElementById('mImg').alt=t.name;
 document.getElementById('mTag').textContent=t.cat;document.getElementById('mTitle').textContent=t.name;
 document.getElementById('mDesc').textContent=t.desc;
 document.getElementById('mPrice').textContent=money(t.price)+' · '+t.unit;
 document.getElementById('mDur').textContent='⏱ '+t.dur;document.getElementById('mSessions').textContent='✦ '+t.sessions;
 dlg.showModal();}
document.getElementById('dlgClose').onclick=function(){dlg.close()};
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
document.getElementById('mBook').onclick=function(){dlg.close();document.getElementById('fTreat').value=current.name;document.getElementById('agendar').scrollIntoView({behavior:'smooth'})};
var sel=document.getElementById('fTreat');
treatments.forEach(function(t){var o=document.createElement('option');o.value=t.name;o.textContent=t.name+' — '+money(t.price);sel.appendChild(o)});
var o2=document.createElement('option');o2.value='Avaliação geral';o2.textContent='Avaliação geral';sel.appendChild(o2);
var timesBox=document.getElementById('times');
['08:00','09:30','11:00','13:30','15:00','16:30','18:00'].forEach(function(h){
 var b=document.createElement('button');b.type='button';b.className='time';b.textContent=h;
 b.onclick=function(){selTime=h;Array.prototype.forEach.call(timesBox.children,function(x){x.classList.toggle('on',x===b)})};
 timesBox.appendChild(b);});
document.getElementById('bookForm').addEventListener('submit',function(e){e.preventDefault();
 var name=document.getElementById('fName').value.trim(),date=document.getElementById('fDate').value,msg=document.getElementById('formMsg');
 if(!name||!date){msg.textContent='Preencha seu nome e a data para continuar.';return}
 if(!selTime){msg.textContent='Escolha um horário para continuar.';return}
 var d=new Date(date+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long'});
 var text='Olá, PureSmile! Sou '+name+' e quero agendar: '+sel.value+', no dia '+d+' às '+selTime+'. Podem confirmar?';
 msg.textContent='Abrindo o WhatsApp com seu agendamento…';
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(text),'_blank');});
var layers=[
{name:'Esmalte',desc:'A camada que protege e dá brilho ao sorriso.',el:'layerEnamel'},
{name:'Dentina',desc:'Sustenta a cor natural do dente e absorve impactos.',el:'layerDentin'},
{name:'Polpa',desc:'Onde ficam nervo e vasos: é ela que sente dor e frio.',el:'layerPulp'},
{name:'Raiz',desc:'Ancora o dente ao osso e mantém tudo firme.',el:'layerRoot'}];
var layersBox=document.getElementById('layers');
layers.forEach(function(l,i){
 var b=document.createElement('button');b.className='layer'+(i===0?' on':'');
 b.innerHTML='<span class="num">0'+(i+1)+'</span><span><b>'+l.name+'</b><span>'+l.desc+'</span></span>';
 b.onclick=function(){
  Array.prototype.forEach.call(layersBox.children,function(x){x.classList.remove('on')});b.classList.add('on');
  layers.forEach(function(x){document.getElementById(x.el).style.opacity=(x===l?'1':'.18')});
  document.getElementById('bigTooth').style.transform='rotateY('+(i*22-30)+'deg) scale(1.04)';
  document.getElementById('scanInfo').innerHTML=l.name+'<span>'+l.desc+'</span>';};
 layersBox.appendChild(b);});
var ba=document.getElementById('ba'),dragging=false;
function setBA(x){var r=ba.getBoundingClientRect();var p=Math.max(4,Math.min(96,(x-r.left)/r.width*100));ba.style.setProperty('--pos',p+'%')}
ba.addEventListener('pointerdown',function(e){dragging=true;ba.setPointerCapture(e.pointerId);setBA(e.clientX)});
ba.addEventListener('pointermove',function(e){if(dragging)setBA(e.clientX)});
ba.addEventListener('pointerup',function(){dragging=false});
var hv=document.getElementById('heroVisual'),tc=document.getElementById('toothCard');
hv.addEventListener('pointermove',function(e){var r=hv.getBoundingClientRect();
 var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 tc.style.transform='perspective(700px) rotateY('+(x*34)+'deg) rotateX('+(-y*24)+'deg) translateY('+(y*-10)+'px)';});
hv.addEventListener('pointerleave',function(){tc.style.transform=''});
window.addEventListener('scroll',function(){var y=window.scrollY;if(y<700)tc.style.marginBottom=(y*-.06)+'px'},{passive:true});
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.15});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});setTimeout(function(){document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')})},2800);
document.querySelectorAll('[data-count]').forEach(function(el){var target=+el.dataset.count,start=null;
 function step(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/1400);el.textContent=Math.round(target*p);if(p<1)requestAnimationFrame(step)}
 requestAnimationFrame(step);});
document.getElementById('burger').onclick=function(){document.getElementById('links').classList.toggle('open')};
document.querySelectorAll('#links a').forEach(function(a){a.onclick=function(){document.getElementById('links').classList.remove('open')}});
