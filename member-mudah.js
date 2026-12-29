/* TAMPILAN MUDAH V33 (2026-12-28) - khusus MEMBER usia 50+ : tulisan besar, satu tugas satu layar.
   Hanya tampilan; penyimpanan tetap lewat fungsi Supabase yang sama. Admin tidak terpengaruh.
   Untuk kembali ke tampilan lama: hapus baris <script src="member-mudah.js"> di akhir index.html. */
(function(){
'use strict';
var ADMIN_WA=['6281511092849','62881012411377'];
var PAGES={memberDashboard:home,program:task,activity:sales,leads:lead};
var S={page:'',classic:'',idx:-1,list:false,msg:'',err:'',busy:false,sig:'',day:0,date:0,form:null,dirty:false,saved:false,L:null};
var box=null;
var CSS=`
#ezScreen{display:none}
body[data-ez] #ezScreen{display:block;max-width:680px;margin:0 auto;position:relative;z-index:1;color:#10214d;font-size:20px;line-height:1.45}
body[data-ez]:not([data-ez=memberDashboard]) .page.active{display:none!important}
body[data-ez=memberDashboard] #page-memberDashboard{max-width:680px;margin:0 auto}
body[data-ez=memberDashboard] #page-memberDashboard>*:not(#memberVideoSection):not(#memberScheduleWebinarCard){display:none!important}
#ezScreen *{box-sizing:border-box}
#ezScreen h2{font-size:28px;line-height:1.25;margin:0 0 8px;font-weight:800}
html body #ezScreen p{margin:0 0 14px;font-size:20px!important}
#ezScreen .c>:last-child{margin-bottom:0}
#ezScreen .c{background:#fff;border:2px solid #cfdcf5;border-radius:20px;padding:20px;margin-bottom:16px}
#ezScreen button,#ezScreen a.b{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;min-height:64px;padding:14px 18px;margin:0 0 12px;border-radius:16px;border:2px solid #0a4fe0;background:#fff;color:#0a3fb8;font-size:21px;font-weight:800;line-height:1.25;text-align:center;text-decoration:none;cursor:pointer}
#ezScreen button:focus-visible,#ezScreen a.b:focus-visible,#ezScreen input:focus,#ezScreen textarea:focus,#ezScreen select:focus{outline:4px solid #ffc928;outline-offset:2px}
#ezScreen button.go{background:#0a4fe0;color:#fff}
#ezScreen button.ok{background:#0b7a3e;border-color:#0b7a3e;color:#fff;min-height:76px;font-size:25px}
#ezScreen button:disabled{opacity:.6}
#ezScreen button.menu{justify-content:flex-start;text-align:left;min-height:92px;font-size:23px}
#ezScreen button.menu i{font-style:normal;font-size:36px;flex:0 0 46px}
html body #ezScreen button.menu small{display:block;font-size:18px!important;font-weight:600;margin-top:2px}
#ezScreen button.back{width:auto;min-height:56px;font-size:19px;border-color:#9fb4dd;color:#10214d;padding:10px 18px}
#ezScreen a.help{border-color:#0b7a3e;color:#0b6a36}
#ezScreen .ezbar{width:100%;height:20px;border-radius:99px;background:#dfe8fa;overflow:hidden;margin:6px 0 12px}
#ezScreen .ezbar span{display:block;height:100%;background:#0b7a3e}
#ezScreen .big{font-size:28px;font-weight:800;line-height:1.35;margin:10px 0 14px}
#ezScreen .hint{background:#fff5d1;border-radius:14px;padding:12px 14px;font-size:19px;margin-bottom:16px}
#ezScreen .yes{background:#e4f7ec;color:#0a5a2e;border:2px solid #0b7a3e;border-radius:14px;padding:14px;font-weight:800;margin-bottom:14px}
#ezScreen .no{background:#fdecec;color:#9b1c1c;border:2px solid #c53030;border-radius:14px;padding:14px;font-weight:700;margin-bottom:14px}
#ezScreen .row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#ezScreen button.t{justify-content:flex-start;text-align:left;font-size:20px;font-weight:700;color:#10214d;border-color:#cfdcf5}
#ezScreen button.t b{flex:0 0 40px;height:40px;border:3px solid #6f86b8;border-radius:10px;display:grid;place-items:center;font-size:26px;color:#fff}
#ezScreen button.t.d b{background:#0b7a3e;border-color:#0b7a3e}
html body #ezScreen .q{color:#10214d;font-weight:800;font-size:22px!important;margin-bottom:10px;display:block}
#ezScreen .step{display:grid;grid-template-columns:76px 1fr 76px;gap:10px}
#ezScreen .step button{font-size:38px;min-height:72px;margin:0;padding:0}
#ezScreen input,#ezScreen select,#ezScreen textarea{width:100%;min-height:64px;border:2px solid #6f86b8;border-radius:14px;padding:12px 14px;font-size:22px!important;color:#10214d;background:#fff;font-family:inherit}
#ezScreen input[type=number]{appearance:textfield;-moz-appearance:textfield}
#ezScreen input::-webkit-inner-spin-button{appearance:none;margin:0}
html body #ezScreen .step input{text-align:center;font-size:32px!important;font-weight:800;min-height:72px}
#ezScreen button.on{background:#0a4fe0;color:#fff}
#ezScreen button.on::after{content:"\\2713"}
#ezScreen .li{border-top:2px solid #e2eafa;padding:14px 0}
html body.mtheme .page.active .field label,html body.mtheme .page.active label{font-size:18px!important}
html body.mtheme .page.active input:not([type=checkbox]):not([type=radio]),html body.mtheme .page.active select,html body.mtheme .page.active textarea{font-size:19px!important;min-height:56px}
html body.mtheme .page.active .title p,html body.mtheme .page.active p,html body.mtheme .page.active .muted,html body.mtheme .page.active .notice,html body.mtheme .page.active td,html body.mtheme .page.active .small,html body.mtheme .page.active .empty,html body.mtheme .page.active .pill{font-size:18px!important;line-height:1.45}
html body.mtheme .page.active th,html body.mtheme .page.active .label,html body.mtheme .page.active .card .label{font-size:16px!important}
html body.mtheme .page.active .btn,html body.mtheme .page.active .reportTab,html body.mtheme .page.active .btnMini,html body.mtheme .page.active .linkBtns a{font-size:18px!important;min-height:56px!important;display:inline-flex;align-items:center;justify-content:center}
#ezBack,#ezHelp{display:none}
body.mtheme:not([data-ez]) #ezHelp{display:block;max-width:680px;margin:20px auto 0}
#ezHelp a{display:flex;align-items:center;justify-content:center;width:100%;min-height:64px;padding:14px 18px;margin:0 0 12px;border-radius:16px;border:2px solid #0b7a3e;background:#fff;color:#0b6a36;font-size:21px;font-weight:800;line-height:1.25;text-align:center;text-decoration:none;box-sizing:border-box}
body.mtheme:not([data-ez]) #ezBack{display:block;margin:0 0 14px;min-height:56px;padding:10px 18px;border-radius:16px;border:2px solid #9fb4dd;background:#fff;color:#10214d;font-size:19px;font-weight:800}
html body #memberPopupOverlay{padding:12px!important}
html body #memberPopupOverlay .popupBox{width:fit-content!important;max-width:min(860px,100%)!important;max-height:calc(100vh - 24px)!important;max-height:calc(100dvh - 24px)!important;padding:10px!important}
html body #memberPopupOverlay #memberPopupImage{width:auto!important;max-width:100%!important;max-height:calc(100vh - 54px)!important;max-height:calc(100dvh - 54px)!important;margin:0 auto!important}
html body #memberPopupOverlay .popupBox:has(#memberPopupButton[href]:not([style*="display: none"])) #memberPopupImage{max-height:calc(100vh - 170px)!important;max-height:calc(100dvh - 170px)!important;margin-bottom:12px!important}
html body #memberPopupOverlay .popupClose{margin:0 0 -44px 8px!important;width:44px!important;height:44px!important;top:4px!important}
body[data-ez=memberDashboard] .content{display:flex;flex-direction:column}
html body[data-ez=memberDashboard] #page-memberDashboard.active{display:contents!important}
body[data-ez=memberDashboard] .content>*,body[data-ez=memberDashboard] #page-memberDashboard>*{order:1}
body[data-ez=memberDashboard] #ezScreen{width:100%}
body[data-ez=memberDashboard] #memberVideoSection{order:0;width:100%;max-width:680px;margin:0 auto 16px!important}
body[data-ez=memberDashboard] #memberScheduleWebinarCard{order:2;width:100%;max-width:680px;margin:0 auto 16px!important}
@media(max-width:720px){html body #memberPopupOverlay{padding:6px!important}html body #memberPopupOverlay .popupBox{padding:5px!important}}
html body #memberVideoSection .vmCard{border-radius:14px}
html body #memberVideoSection .vmBody h4{font-size:17px}
@media(min-width:641px){#memberVideoSection:has(.vmGrid){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}#memberVideoSection:has(.vmGrid)>.vmHead,#memberVideoSection:has(.vmGrid)>.vmMore{grid-column:1/-1;margin:0}#memberVideoSection:has(.vmGrid)>.vmFeatured,#memberVideoSection>.vmGrid{display:contents}}
#memberVideoSection .vmPlayer iframe{pointer-events:none}
#memberVideoSection .ezPlay{position:absolute;inset:0;z-index:2;width:100%;height:100%;border:0;background:transparent;cursor:pointer}
#memberVideoSection .ezPlay:focus-visible{outline:4px solid #ffc928;outline-offset:-4px}
#ezVideo{position:fixed;inset:0;z-index:50001;display:flex;align-items:center;justify-content:center;background:rgba(5,12,35,.86);padding:12px}
#ezVideo .ezvBox{width:min(100%,1000px,calc((100vh - 110px)*16/9))}
#ezVideo .ezvTop{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:10px;color:#fff;font-size:19px;font-weight:800;line-height:1.3}
#ezVideo .ezvTop button{flex:0 0 auto;min-height:48px;padding:8px 18px;border:0;border-radius:12px;background:#fff;color:#10214d;font:inherit;font-size:18px;cursor:pointer}
#ezVideo .ezvTop button:focus-visible{outline:4px solid #ffc928;outline-offset:2px}
#ezVideo iframe{display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:14px;background:#000}
html body #page-reward .three>.panel{margin:0!important}
@media(max-width:380px){#ezScreen .step{grid-template-columns:64px 1fr 64px}#ezScreen .big{font-size:25px}}
`;
var ARTI=[[/japri/i,'Japri = kirim pesan WhatsApp langsung ke orangnya.'],[/follow.?up/i,'Follow-up = hubungi lagi orang yang sudah pernah dichat.'],[/probing/i,'Probing = tanya-tanya kebutuhannya, misalnya mau berangkat kapan dan dengan siapa.'],[/\blead\b|prospek/i,'Lead / prospek = orang yang tertarik ikut umroh.'],[/database/i,'Database = daftar nama dan nomor WhatsApp kenalan Anda.'],[/\bDM\b/,'DM = pesan masuk di Instagram atau Facebook.'],[/\bstory\b/i,'Story = status WhatsApp atau Instagram yang hilang setelah 24 jam.'],[/flyer/i,'Flyer = gambar promosi paket umroh.'],[/FAQ/,'FAQ = daftar pertanyaan yang sering ditanyakan beserta jawabannya.'],[/testimoni/i,'Testimonial = cerita jamaah yang sudah pernah berangkat.'],[/price ?list/i,'Price list = daftar harga paket.'],[/flight/i,'Flight = pesawat dan jadwal terbangnya.'],[/\bbio\b/i,'Bio = tulisan singkat tentang Anda di profil.'],[/closing/i,'Closing = calon jamaah jadi mendaftar.'],[/konten/i,'Konten = foto, video, atau tulisan yang Anda unggah.']];
var Q=[['japri','aJapri','Berapa orang baru yang Anda chat?'],['conv','aConv','Berapa orang yang membalas?'],['follow','aFollow','Berapa orang lama yang Anda hubungi lagi?'],['lead','','Berapa orang yang tertarik umroh?'],['offer','aOffer','Berapa orang yang sudah Anda kirimi harga?'],['closing','aClose','Berapa orang yang jadi mendaftar?'],['referral','aReferral','Berapa orang yang datang dari ajakan teman?']];
var MINAT=[['Hot','🔥 Sangat tertarik'],['Warm','🙂 Masih pikir-pikir'],['Cold','❄️ Belum tertarik']];

function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(m){return '&#'+m.charCodeAt(0)+';'})}
function me(){try{return currentRole==='member'&&currentUser?currentUser:null}catch(e){return null}}
function tok(){return (window.umrohMemberSession&&window.umrohMemberSession.get&&window.umrohMemberSession.get())||''}
function day(){return Math.min(60,Math.max(1,Number(me().day||1)))}
function tasks(){return window.tasksForDay(day())||[]}
function checks(){var u=me(),d=day();u.checks=u.checks||{};return u.checks[d]=u.checks[d]||{}}
function count(){var c=checks();return tasks().filter(function(_,i){return c[i]===true}).length}
function iso(back){var x=new Date(Date.now()-back*864e5);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')}
async function rpc(name,args){
  if(!window.supabaseClient||!tok())throw new Error('Silakan keluar lalu masuk lagi.');
  args.p_token=tok();var r=await window.supabaseClient.rpc(name,args);
  if(r.error)throw r.error;if(!r.data||!r.data.success)throw new Error((r.data&&r.data.message)||'');return r.data;
}
function fail(e){console.error('Tampilan mudah:',e);return 'Belum tersimpan. Periksa internet Anda, lalu tekan sekali lagi.'+(e&&e.message&&!/fetch/i.test(e.message)?' ('+e.message+')':'')}
async function reread(){try{if(window.loadMemberCentral)await window.loadMemberCentral()}catch(e){}}
function help(){var u=me();return ADMIN_WA.map(function(wa,n){return '<a class="b help" target="_blank" rel="noopener" href="https://wa.me/'+wa+'?text='+encodeURIComponent('Assalamualaikum Admin, saya '+(u.name||'')+'. Saya butuh bantuan mengisi aplikasi Pasukan Umroh.')+'">💬 Butuh bantuan? Chat Admin '+(n+1)+'</a>'}).join('')}
function back(){return '<button class="back" data-a="page" data-v="memberDashboard">← Kembali ke Beranda</button>'}
function note(){return (S.msg?'<div class="yes" role="status">✓ '+esc(S.msg)+'</div>':'')+(S.err?'<div class="no" role="alert">'+esc(S.err)+'</div>':'')}
function bar(n,t){return '<div class="ezbar"><span style="width:'+(t?n/t*100:0)+'%"></span></div>'}

function home(){
  var t=tasks().length,n=count(),u=me();
  return '<div class="c"><h2>Assalamualaikum, '+esc(String(u.name||'').split(' ')[0])+'</h2><p>Hari ke-<b>'+day()+'</b> dari 60. '+(t?(n>=t?'Tugas hari ini sudah selesai semua. Alhamdulillah!':'Sudah selesai <b>'+n+'</b> dari <b>'+t+'</b> tugas.'):'')+'</p>'+bar(n,t)+
  '<button class="menu go" data-a="page" data-v="program"><i>✅</i><span>'+(n?'Lanjutkan Tugas Hari Ini':'Kerjakan Tugas Hari Ini')+'<small>Satu per satu, bisa berhenti kapan saja</small></span></button>'+
  '<button class="menu" data-a="page" data-v="activity"><i>📝</i><span>Catat Jualan Hari Ini<small>Berapa orang yang dihubungi</small></span></button>'+
  '<button class="menu" data-a="page" data-v="leads"><i>🙋</i><span>Tambah Calon Jamaah<small>Cukup nama dan nomor WhatsApp</small></span></button></div>'+
  '<div class="row2"><button data-a="page" data-v="materials">📚 Materi</button><button data-a="page" data-v="reward">🏆 Hadiah</button></div><button data-a="classic" data-v="memberDashboard">📊 Lihat Laporan Saya</button>'+help();
}
function next(from){var t=tasks(),c=checks();for(var i=from;i<t.length;i++)if(c[i]!==true)return i;return -1}
function task(){
  var t=tasks(),c=checks(),n=count(),h=back()+note();
  if(!t.length)return h+'<div class="c"><h2>Tugas hari ini belum muncul</h2><p>Tunggu sebentar. Kalau tetap kosong, hubungi Admin.</p></div>'+help();
  var top='<h2>Tugas Hari ke-'+day()+'</h2><p>Selesai <b>'+n+'</b> dari <b>'+t.length+'</b> tugas</p>'+bar(n,t.length);
  if(S.list)return h+'<div class="c">'+top+'<p>Tekan tugas yang sudah dikerjakan.</p>'+t.map(function(x,i){return '<button class="t'+(c[i]===true?' d':'')+'" aria-pressed="'+(c[i]===true)+'" data-a="toggle" data-v="'+i+'"><b>'+(c[i]===true?'✓':'')+'</b><span>'+esc(x)+'</span></button>'}).join('')+(n>=t.length?finishBtn():'')+'<button data-a="list">Tampilkan satu per satu</button></div>'+help();
  if(n>=t.length)return h+'<div class="c">'+top+'<div class="big">🎉 Alhamdulillah, semua tugas hari ini selesai!</div>'+finishBtn()+'<button data-a="list">Lihat semua tugas</button></div>'+help();
  if(S.idx<0||S.idx>=t.length)S.idx=next(0);
  var i=S.idx,a=ARTI.filter(function(x){return x[0].test(t[i])}).slice(0,2).map(function(x){return esc(x[1])}).join('<br>');
  return h+'<div class="c">'+top+'</div><div class="c"><p><b>Tugas '+(i+1)+' dari '+t.length+'</b></p><div class="big">'+esc(t[i])+'</div>'+(a?'<div class="hint">💡 '+a+'</div>':'')+
  (c[i]===true?'<div class="yes">✓ Tugas ini sudah dikerjakan</div><button class="go" data-a="skip">Lanjut ke tugas berikutnya</button><button data-a="toggle" data-v="'+i+'">Batalkan, belum dikerjakan</button>'
  :'<button class="ok" data-a="done"'+(S.busy?' disabled':'')+'>'+(S.busy?'Menyimpan...':'✓ SUDAH')+'</button><button data-a="skip">Nanti dulu, lewati</button>')+
  (i>0?'<button data-a="prev">← Tugas sebelumnya</button>':'')+'</div><button data-a="list">📋 Lihat semua tugas</button>'+help();
}
function finishBtn(){return day()>=60?'<div class="yes">Program 60 hari sudah selesai. Barakallah!</div>':'<button class="ok" data-a="finish"'+(S.busy?' disabled':'')+'>'+(S.busy?'Menyimpan...':'Buka Hari ke-'+(day()+1))+'</button>'}
async function setCheck(i,val){
  if(S.busy)return false;var c=checks(),old=c[i]===true,d=day();S.busy=true;S.msg=S.err='';c[i]=val;draw();
  var snap={};tasks().forEach(function(_,k){snap[k]=c[k]===true});
  try{await rpc('member_checklist_upsert',{p_program_day:d,p_checks:snap});return true}
  catch(e){checks()[i]=old;S.err=fail(e);return false}
  finally{S.busy=false}
}
function loadForm(){
  var d=iso(S.date),r=(me().activityLog||[]).find(function(x){return x.date===d});S.form={day:r&&r.day||day(),notes:r&&r.notes||''};
  Q.forEach(function(q){S.form[q[0]]=Number(r&&r[q[0]]||0)});S.has=!!r;
}
function sales(){
  if(!S.form||!S.dirty)loadForm();
  if(S.saved)return back()+'<div class="c"><div class="big">✅ Catatan sudah tersimpan</div><p>Terima kasih. Besok diisi lagi, ya.</p><button data-a="again">Ubah catatan ini</button><button class="go" data-a="page" data-v="memberDashboard">Kembali ke Beranda</button></div>'+help();
  return back()+note()+'<div class="c"><h2>Catat Jualan</h2><p>Tekan tombol + untuk menambah. Kalau tidak ada, biarkan 0.</p><div class="row2"><button class="'+(S.date?'':'on')+'" data-a="date" data-v="0">Hari ini</button><button class="'+(S.date?'on':'')+'" data-a="date" data-v="1">Kemarin</button></div>'+(S.has?'<div class="hint">Hari ini sudah pernah diisi. Anda bisa menambah atau mengubahnya.</div>'.replace('Hari ini',S.date?'Kemarin':'Hari ini'):'')+'</div>'+
  Q.map(function(q){return '<div class="c"><label class="q" for="ez_'+q[0]+'">'+q[2]+'</label><div class="step"><button data-a="minus" data-v="'+q[0]+'" aria-label="Kurangi">−</button><input id="ez_'+q[0]+'" data-f="'+q[0]+'" type="number" min="0" inputmode="numeric" value="'+S.form[q[0]]+'"><button class="go" data-a="plus" data-v="'+q[0]+'" aria-label="Tambah">+</button></div></div>'}).join('')+
  '<div class="c"><label class="q" for="ez_notes">Catatan (boleh dikosongkan)</label><textarea id="ez_notes" data-f="notes" rows="3" placeholder="Contoh: Bu Ani mau berangkat bulan Syawal">'+esc(S.form.notes)+'</textarea></div><div id="ezErr"></div><button class="ok" data-a="saveSales">SIMPAN</button><button data-a="classic" data-v="activity">Lihat catatan sebelumnya</button>'+help();
}
function plans(){var o=document.querySelectorAll('#lPlan option'),B=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],now=new Date(),r=['Belum tahu'];
  o.forEach(function(x){var v=x.value,m=v.match(/^(\S+) (\d{4})$/);if(v==='Lainnya'||(m&&B.indexOf(m[1])>=0&&Number(m[2])*12+B.indexOf(m[1])<now.getFullYear()*12+now.getMonth()))return;r.push(v)});return r}
function lead(){
  var L=S.L=S.L||{name:'',wa:'',res:'',plan:'Belum tahu'},rows=(me().leads||[]).slice().sort(function(a,b){return String(b.date).localeCompare(String(a.date))});
  var form=S.saved?'<div class="c"><div class="big">✅ '+esc(S.saved)+' sudah tersimpan</div><button class="go" data-a="again">+ Tambah calon jamaah lagi</button></div>':
  note()+'<div class="c"><h2>Tambah Calon Jamaah</h2><label class="q" for="ez_name">1. Siapa namanya?</label><input id="ez_name" data-l="name" autocomplete="off" placeholder="Contoh: Ibu Ani" value="'+esc(L.name)+'"></div>'+
  '<div class="c"><label class="q" for="ez_wa">2. Berapa nomor WhatsApp-nya?</label><input id="ez_wa" data-l="wa" type="tel" inputmode="tel" autocomplete="off" placeholder="08..." value="'+esc(L.wa)+'"></div>'+
  '<div class="c"><span class="q">3. Seberapa tertarik?</span>'+MINAT.map(function(m){return '<button class="'+(L.res===m[0]?'on':'')+'" aria-pressed="'+(L.res===m[0])+'" data-a="minat" data-v="'+m[0]+'">'+m[1]+'</button>'}).join('')+'</div>'+
  '<div class="c"><label class="q" for="ez_plan">4. Rencana berangkat kapan?</label><select id="ez_plan" data-l="plan">'+plans().map(function(p){return '<option'+(p===L.plan?' selected':'')+'>'+esc(p)+'</option>'}).join('')+'</select></div><div id="ezErr"></div><button class="ok" data-a="saveLead">SIMPAN</button><button data-a="full">Isi lebih lengkap</button>';
  return back()+form+'<div class="c"><h2>Calon Jamaah Saya ('+rows.length+')</h2>'+(rows.length?rows.slice(0,S.all?rows.length:5).map(function(r){var m=MINAT.find(function(x){return x[0]===r.response});return '<div class="li"><b>'+esc(r.name)+'</b><p>'+esc(r.contact)+'<br>'+esc(m?m[1]:r.response||'')+'</p><button data-a="edit" data-v="'+esc(r.id)+'">Ubah data</button></div>'}).join('')+(rows.length>5&&!S.all?'<button data-a="all">Lihat semua</button>':''):'<p>Belum ada. Isi yang pertama di atas.</p>')+'</div>'+help();
}
function sig(){var u=me();return [S.page,u.id,day(),tasks().length,JSON.stringify(checks()),(u.leads||[]).length,JSON.stringify(u.activityLog||[]).length].join('|')}
function draw(){if(!me()||!PAGES[S.page]||S.classic)return;box.innerHTML=PAGES[S.page]();S.sig=sig()}
function open(p){S.classic='';S.msg=S.err='';S.idx=-1;S.list=false;S.form=null;S.dirty=false;S.saved=false;S.date=0;S.L=null;S.all=false;window.showPage(p);tick();draw();window.scrollTo(0,0)}
function classic(p){S.classic=p;tick();window.scrollTo(0,0)}
function err(m){var e=document.getElementById('ezErr');if(e){e.innerHTML='<div class="no" role="alert">'+esc(m)+'</div>';e.scrollIntoView({block:'center'})}}

/* tombol Chat Admin di menu yang tidak memakai layar mudah (Materi, Hadiah, Profil, Closing, laporan) */
function helpAll(u){var h=document.getElementById('ezHelp'),k=u.name||'';if(!h){h=document.createElement('div');h.id='ezHelp';box.parentNode.appendChild(h)}if(h.getAttribute('data-n')!==k||!h.firstChild){h.setAttribute('data-n',k);h.innerHTML=help()}}

/* pantau halaman aktif; gambar ulang hanya kalau datanya berubah dan member tidak sedang mengetik */
function tick(){
  var u=me(),a=document.querySelector('.page.active'),p=a?a.id.slice(5):'';
  if(u&&p!==S.page){S.page=p;if(S.classic!==p)S.classic='';S.idx=-1;S.form=null;S.dirty=false;S.saved=false;S.L=null;S.msg=S.err='';S.sig=''}
  var on=!!(u&&PAGES[p]&&S.classic!==p);
  if(on)document.body.setAttribute('data-ez',p);else document.body.removeAttribute('data-ez');
  if(!u){closeVideo();S.page='';S.sig='';box.innerHTML='';return}
  playButtons();
  helpAll(u);
  if(on&&!S.busy&&!S.dirty&&S.sig!==sig())draw();
  var N={memberDashboard:'🏠  Beranda',program:'✅  Tugas Hari Ini',activity:'📝  Catat Jualan',leads:'🙋  Calon Jamaah',reward:'🏆  Hadiah'};
  Object.keys(N).forEach(function(k){var e=document.querySelector('#memberNav .navItem[data-page="'+k+'"]');if(e&&e.textContent!==N[k])e.textContent=N[k]});
}
var ACT={
  page:function(v){open(v)},
  classic:function(v){classic(v)},
  list:function(){S.list=!S.list;S.msg=S.err='';S.idx=-1;draw();window.scrollTo(0,0)},
  done:async function(){var i=S.idx;if(await setCheck(i,true)){S.msg='Tersimpan. Lanjut tugas berikutnya.';var k=next(i+1);S.idx=k<0?next(0):k}draw();window.scrollTo(0,0)},
  toggle:async function(v){var y=window.scrollY,i=Number(v);if(await setCheck(i,checks()[i]!==true))S.msg=S.list?'':'Tersimpan.';draw();if(S.err)window.scrollTo(0,0);else window.scrollTo(0,y)},
  skip:function(){S.msg=S.err='';var k=next(S.idx+1);if(k<0){k=next(0);S.msg='Ini tugas yang tadi dilewati.'}S.idx=k;draw();window.scrollTo(0,0)},
  prev:function(){S.msg=S.err='';S.idx=Math.max(0,S.idx-1);draw();window.scrollTo(0,0)},
  finish:async function(){
    if(S.busy)return;S.busy=true;S.err='';draw();
    try{await rpc('member_day_complete_v19',{});await reread();S.idx=-1;S.list=false;S.msg='Hari ke-'+day()+' sudah terbuka.'}
    catch(e){S.err=fail(e)}S.busy=false;draw();window.scrollTo(0,0)},
  date:function(v){S.date=Number(v);S.dirty=false;S.form=null;draw()},
  plus:function(v){step(v,1)},minus:function(v){step(v,-1)},
  again:function(){S.saved=false;S.L=null;S.dirty=false;S.form=null;draw();window.scrollTo(0,0)},
  saveSales:async function(v,b){
    if(S.busy)return;var f=S.form;S.busy=true;b.disabled=true;b.textContent='Menyimpan...';
    try{await rpc('member_activity_upsert',{p_activity_date:iso(S.date),p_program_day:f.day,p_japri:f.japri,p_follow_up:f.follow,p_conversation:f.conv,p_lead:f.lead,p_offer:f.offer,p_closing:f.closing,p_referral:f.referral,p_notes:String(f.notes).trim()});
      await reread();S.dirty=false;S.saved=true;S.busy=false;draw();window.scrollTo(0,0)}
    catch(e){S.busy=false;b.disabled=false;b.textContent='SIMPAN';err(fail(e))}},
  minat:function(v){S.L.res=v;S.dirty=true;var y=window.scrollY;draw();window.scrollTo(0,y)},
  saveLead:async function(v,b){
    if(S.busy)return;var L=S.L,n=L.name.trim(),w=L.wa.replace(/[^\d+]/g,'');
    if(!n)return err('Nama belum diisi.');if(w.replace(/\D/g,'').length<9)return err('Nomor WhatsApp belum lengkap. Contoh: 081234567890');if(!L.res)return err('Pilih dulu seberapa tertarik orangnya (nomor 3).');
    S.busy=true;b.disabled=true;b.textContent='Menyimpan...';
    try{await rpc('member_lead_upsert',{p_id:null,p_lead_date:iso(0),p_lead_time:null,p_name:n,p_city:'',p_contact:w,p_source:'WhatsApp Organik',p_response:L.res,p_plan:L.plan,p_funnel:'Greeting',p_closing:'Belum Closing',p_closing_date:null,p_fu1:null,p_fu1_response:'Respon',p_fu2:null,p_fu2_response:'Respon',p_fu3:null,p_fu3_response:'Respon',p_no_close:'',p_cs:me().name||'',p_note:'',p_score:0});
      await reread();S.dirty=false;S.saved=n;S.L=null;S.busy=false;draw();window.scrollTo(0,0)}
    catch(e){S.busy=false;b.disabled=false;b.textContent='SIMPAN';err(fail(e))}},
  full:function(){var L=S.L,g=function(i){return document.getElementById(i)};classic('leads');if(window.resetLeadForm)window.resetLeadForm();g('lName').value=L.name;g('lContact').value=L.wa;if(L.res)g('lResponse').value=L.res;g('lDate').value=iso(0);S.dirty=false},
  edit:function(v){classic('leads');window.editLead(v);window.scrollTo(0,0)},
  all:function(){S.all=true;draw()}
};
function step(k,n){S.form[k]=Math.max(0,(Number(S.form[k])||0)+n);S.dirty=true;document.getElementById('ez_'+k).value=S.form[k]}
/* V40: video dibuka sebagai pop up besar, ukuran sama untuk semua video */
function playButtons(){document.querySelectorAll('#memberVideoSection .vmPlayer').forEach(function(p){
  if(p.querySelector('.ezPlay'))return;var f=p.querySelector('iframe'),b=document.createElement('button');if(!f)return;f.tabIndex=-1;
  b.type='button';b.className='ezPlay';b.setAttribute('aria-label','Putar video '+(f.title||''));b.onclick=function(){openVideo(f,b)};p.appendChild(b)})}
function openVideo(f,from){
  var m=String(f.src).match(/\/embed\/([\w-]{11})/);if(!m)return;closeVideo();
  var o=document.createElement('div');o.id='ezVideo';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',f.title||'Video');
  o.innerHTML='<div class="ezvBox"><div class="ezvTop"><span>'+esc(f.title||'Video')+'</span><button type="button">✕ Tutup</button></div><iframe src="https://www.youtube-nocookie.com/embed/'+m[1]+'?autoplay=1&rel=0&playsinline=1" title="'+esc(f.title||'Video')+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
  o.onclick=function(e){if(e.target===o||e.target.closest('button'))closeVideo()};o._from=from;
  document.body.appendChild(o);document.addEventListener('keydown',escVideo);o.querySelector('button').focus();
}
function escVideo(e){if(e.key==='Escape')closeVideo()}
function closeVideo(){var o=document.getElementById('ezVideo');if(!o)return;o.remove();document.removeEventListener('keydown',escVideo);if(o._from&&o._from.isConnected)o._from.focus()}
function boot(){
  var st=document.createElement('style');st.id='memberMudahV33';st.textContent=CSS;document.head.appendChild(st);
  var ref=document.getElementById('page-memberDashboard');box=document.createElement('div');box.id='ezScreen';ref.parentNode.insertBefore(box,ref);
  var bk=document.createElement('button');bk.id='ezBack';bk.type='button';bk.textContent='← Kembali ke Beranda';bk.onclick=function(){open('memberDashboard')};ref.parentNode.insertBefore(bk,ref);
  box.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(b&&!b.disabled&&ACT[b.dataset.a])ACT[b.dataset.a](b.dataset.v,b)});
  box.addEventListener('input',function(e){var t=e.target;if(t.dataset.f){S.form[t.dataset.f]=t.dataset.f==='notes'?t.value:Math.max(0,Math.floor(Number(t.value)||0));S.dirty=true}if(t.dataset.l){S.L[t.dataset.l]=t.value;S.dirty=true}});
  box.addEventListener('focusin',function(e){if(e.target.type==='number')e.target.select()});
  /* V38: tampilan langsung mengikuti halaman aktif, supaya halaman lama tidak sempat bertumpuk */
  new MutationObserver(function(l){if(l.some(function(x){return x.target.classList.contains('page')}))tick()}).observe(ref.parentNode,{subtree:true,attributes:true,attributeFilter:['class']});
  setInterval(function(){tick()},600);tick();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
