const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Typing effect
const words=['Mahasiswa Informatika','Web Developer','Problem Solver','Pembelajar Seumur Hidup'];
let wi=0,ci=0,del=false;
(function tick(){const w=words[wi];$('#typed').textContent=w.slice(0,ci);
if(!del&&ci===w.length){del=true;return setTimeout(tick,1400)}
if(del&&ci===0){del=false;wi=(wi+1)%words.length}
ci+=del?-1:1;setTimeout(tick,del?40:90)})();
// Scroll: progress, active link, top button
addEventListener('scroll',()=>{
const h=document.documentElement,p=scrollY/(h.scrollHeight-innerHeight)*100;
$('#prog').style.width=p+'%';$('#top').classList.toggle('show',scrollY>500);
let cur='home';$$('section').forEach(s=>{if(scrollY>=s.offsetTop-160)cur=s.id});
$$('.links a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+cur))});
// Reveal + skill bars + counter
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
e.target.classList.add('in');
e.target.querySelectorAll?.('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%');
io.unobserve(e.target)}),{threshold:.2});
$$('.rv,#skills .grid').forEach(e=>io.observe(e));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
const el=e.target,n=+el.dataset.n;let i=0;const t=setInterval(()=>{i+=2;el.textContent=Math.min(i,n);if(i>=n)clearInterval(t)},25);co.unobserve(el)}));
$$('[data-n]').forEach(e=>co.observe(e));
// Foto profil
const PK='photo';
function applyPhoto(src){$$('.pimg').forEach(i=>{if(src)i.src=src;else i.removeAttribute('src')});$$('.pframe').forEach(f=>f.classList.toggle('has',!!src))}
try{const s=localStorage.getItem(PK);if(s)applyPhoto(s)}catch(e){}
$('#pfile').onchange=e=>{const f=e.target.files[0];if(!f)return;if(!f.type.startsWith('image/'))return toast('Pilih file gambar');
const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',.85);applyPhoto(d);try{localStorage.setItem(PK,d)}catch(x){}toast('Foto diperbarui ✓')};im.src=r.result};r.readAsDataURL(f);e.target.value=''};
function delPhoto(){applyPhoto('');try{localStorage.removeItem(PK)}catch(e){}toast('Foto dihapus')}
function zoomPhoto(){const s=$('.pimg').getAttribute('src');if(!s)return $('#pfile').click();openM('Juan De Armando Saragih','Informatika · NIM 2403310693','');$('#me').innerHTML='<img src="'+s+'" alt="Foto profil" style="width:100%;border-radius:14px">'}
// Mobile menu
$('#burger').onclick=()=>$('#links').classList.toggle('open');
$$('.links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
// Theme
const root=document.documentElement;
function setTheme(t){root.dataset.theme=t;$('#theme').textContent=t==='dark'?'☾':'☀';try{localStorage.setItem('th',t)}catch(e){}}
let saved=null;try{saved=localStorage.getItem('th')}catch(e){}
setTheme(saved||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'));
$('#theme').onclick=()=>setTheme(root.dataset.theme==='dark'?'light':'dark');
// Project filter + modal
$$('.f').forEach(b=>b.onclick=()=>{$$('.f').forEach(x=>x.classList.remove('on'));b.classList.add('on');
$$('.pj').forEach(p=>p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.c!==b.dataset.f))});
$$('.pj').forEach(p=>p.onclick=()=>openM(p.dataset.t,p.dataset.d,p.dataset.e));
function openM(t,d,e){$('#mt').textContent=t;$('#md').textContent=d;$('#me').textContent=e;$('#modal').classList.add('open')}
function closeM(){$('#modal').classList.remove('open')}
$('#modal').onclick=e=>{if(e.target.id==='modal')closeM()};
addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
// Toast + copy NIM
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
function copyNim(){const v='2403310693';
(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('NIM disalin ✓')).catch(()=>toast('NIM: '+v))}
// Contact form -> mailto
$('#form').onsubmit=e=>{e.preventDefault();
const s=encodeURIComponent('Pesan dari '+$('#n').value),b=encodeURIComponent($('#p').value+'\n\nDari: '+$('#n').value+' ('+$('#m').value+')');
location.href='mailto:email@contoh.com?subject='+s+'&body='+b;toast('Membuka aplikasi email…')};
// Kutipan Romawi kuno
const Q=[
{l:'Per aspera ad astra',i:'Melalui kesulitan menuju bintang-bintang.',e:'Jalan menuju pencapaian besar selalu penuh rintangan. Setiap tantangan adalah anak tangga menuju impian.',s:'Pepatah Latin · dikaitkan dengan Seneca'},
{l:'Fortes fortuna adiuvat',i:'Keberuntungan menolong orang yang berani.',e:'Mereka yang berani mengambil langkah pertama lebih sering bertemu kesempatan. Keberanian membuka pintu peluang.',s:'Terence · Phormio'},
{l:'Carpe diem',i:'Petiklah hari ini.',e:'Manfaatkan waktu sebaik-baiknya dan jangan menunda. Masa depan bergantung pada apa yang kita kerjakan sekarang.',s:'Horatius · Odes'},
{l:'Veni, vidi, vici',i:'Aku datang, aku melihat, aku menang.',e:'Lambang kemenangan yang cepat dan tegas, diucapkan Julius Caesar. Bertindaklah dengan percaya diri dan tuntaskan.',s:'Julius Caesar'},
{l:'Dum spiro, spero',i:'Selama aku bernapas, aku berharap.',e:'Harapan tidak boleh padam selama hidup masih ada. Selalu ada kesempatan untuk bangkit dan mencoba lagi.',s:'Cicero · kutipan Latin klasik'},
{l:'Faber est suae quisque fortunae',i:'Setiap orang adalah pembentuk nasibnya sendiri.',e:'Masa depan dibangun dari usaha, disiplin, dan keputusan kita sendiri, bukan sekadar takdir.',s:'Appius Claudius Caecus'}
];
let qi=Math.floor(Math.random()*Q.length);
function showQ(){const q=Q[qi],b=$('#qbox');b.classList.add('fade');
setTimeout(()=>{$('#qlat').textContent=q.l;$('#qidn').textContent='“'+q.i+'”';$('#qexp').textContent=q.e;$('#qsrc').textContent='— '+q.s;b.classList.remove('fade')},350)}
$('#qnext').onclick=()=>{qi=(qi+1)%Q.length;showQ()};
$('#qcopy').onclick=()=>{const q=Q[qi],t=q.l+' — '+q.i;
(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Kutipan disalin ✓')).catch(()=>toast(t))};
showQ();