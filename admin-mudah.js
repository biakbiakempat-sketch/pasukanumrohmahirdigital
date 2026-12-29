/* TAMPILAN MUDAH ADMIN V34 (2026-12-29) - Beranda = daftar kerja harian, menu dibuat ringkas.
   Hanya tampilan: tidak menulis apa pun ke Supabase. Tampilan member tidak terpengaruh.
   Untuk mematikan: hapus baris <script src="admin-mudah.js"> di akhir index.html. */
(function(){
'use strict';
var MAIN={adminDashboard:'Beranda',members:'Member',adminLeads:'Penjualan',checklists:'Program'};
var PER=10;
var G={
  siap:{t:'Siap lanjut',d:'Tugas hari ini sudah lengkap, tinggal membuka hari berikutnya.',
    m:'Assalamualaikum mba/mas [nama], tugas Pasukan Umroh Hari [hari] sudah lengkap, jadi hari berikutnya sudah bisa dibuka. Masuk ke dashboard, buka tugasnya, lalu tekan tombol untuk membuka hari berikutnya. Kalau ada kendala, kirim screenshot ke sini ya, nanti saya bantu.'},
  bantu:{t:'Perlu dibantu',d:'Sudah mulai, tapi tugas di hari aktifnya belum lengkap.',
    m:'Assalamualaikum mba/mas [nama], saya lihat tugas Pasukan Umroh Hari [hari] belum selesai. Sekarang tugas minggu pertama sudah kami ringkas jadi 3 per hari. Bagian mana yang kemarin bikin berhenti? Balas di sini ya, nanti saya bantu.'},
  belum:{t:'Belum mulai',d:'Belum pernah mencentang tugas sama sekali.',
    m:'Assalamualaikum mba/mas [nama], program Pasukan Umroh kami mulai lagi dengan tugas yang lebih ringan, 3 per hari di minggu pertama. Balas angka ya:\n1 = Siap ikut\n2 = Mau, tapi butuh bantuan\n3 = Belum bisa sekarang'},
  semua:{t:'Semua member',d:'Seluruh member aktif.',m:'Assalamualaikum mba/mas [nama], '}
};
var S={tab:'siap',q:'',n:PER,sig:'',more:false,rows:[],open:''};
var home=null;
var CSS=`
body[data-az=home] #page-adminDashboard>*:not(#azHome){display:none!important}
#azHome{display:none;color:#10214d;font-size:16px;line-height:1.5;max-width:980px}
body[data-az=home] #azHome{display:block}
#azHome *{box-sizing:border-box}
#azHome h2{font-size:26px;line-height:1.25;margin:0 0 4px}
#azHome p{margin:0;color:#4a5a80;font-size:16px}
#azHome button{font-family:inherit;cursor:pointer}
#azHome button:focus-visible,#azHome a:focus-visible,#azHome input:focus-visible,#azHome textarea:focus-visible,#azHome summary:focus-visible{outline:3px solid #ffc928;outline-offset:2px}
#azHome .azTop{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;margin-bottom:20px}
#azHome .azLink{border:0;background:none;color:#0a4fe0;font-size:15px;font-weight:700;padding:8px 0;text-decoration:underline;white-space:nowrap}
#azHome .azWarn{display:flex;justify-content:space-between;align-items:center;gap:12px;background:#fff5d1;border-radius:12px;padding:12px 16px;margin-bottom:16px;font-weight:700}
#azHome .azTabs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:12px}
#azHome .azTab{text-align:left;background:#fff;border:2px solid #d8e1f3;border-radius:16px;padding:16px;color:#10214d}
#azHome .azTab b{display:block;font-size:34px;line-height:1.1;font-variant-numeric:tabular-nums}
#azHome .azTab span{font-size:16px;font-weight:700}
#azHome .azTab[aria-pressed=true]{background:#11185f;border-color:#11185f;color:#fff}
#azHome .azSales{display:flex;flex-wrap:wrap;gap:4px 22px;color:#4a5a80;margin-bottom:20px;font-size:15px}
#azHome .azSales b{color:#10214d;font-variant-numeric:tabular-nums}
#azHome .azPanel{background:#fff;border:1px solid #d8e1f3;border-radius:16px;padding:20px}
#azHome .azHead{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;margin-bottom:14px}
#azHome .azHead h3{margin:0 0 2px;font-size:20px}
#azHome input[type=search]{width:100%;min-height:48px;border:1px solid #9fb0d4;border-radius:12px;padding:10px 14px;font-size:16px;font-family:inherit;color:#10214d;background:#fff}
#azHome details{margin:12px 0 4px}
#azHome summary{cursor:pointer;color:#0a4fe0;font-weight:700;font-size:15px;padding:6px 0}
#azHome textarea{width:100%;min-height:150px;border:1px solid #9fb0d4;border-radius:12px;padding:12px;font:inherit;color:#10214d;background:#fff;margin:6px 0}
#azHome .azRow{display:flex;align-items:center;gap:14px;padding:13px 0;border-top:1px solid #e6ecf8}
#azHome .azWho{flex:1;min-width:0}
#azHome .azWho b{display:block;font-size:17px;overflow-wrap:anywhere}
#azHome .azWho small{font-size:15px;color:#4a5a80}
#azHome a.azWa{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:8px 18px;border-radius:12px;background:#0b7a3e;color:#fff;font-weight:800;font-size:15px;text-decoration:none;white-space:nowrap}
#azHome .azRow.done a.azWa{background:#fff;color:#0b6a36;box-shadow:inset 0 0 0 2px #0b7a3e}
#azHome .azMore{width:100%;min-height:48px;margin-top:8px;border-radius:12px;border:1px solid #9fb0d4;background:#fff;color:#10214d;font-weight:700;font-size:16px}
#azHome .azWho button{display:block;width:100%;border:0;background:none;padding:0;text-align:left;color:inherit;font-size:inherit}
#azHome .azTrack{display:block;height:8px;max-width:320px;border-radius:4px;background:#e3eaf8;margin:7px 0 5px;overflow:hidden}
#azHome .azTrack u{display:block;height:100%;background:#0a4fe0;border-radius:4px}
#azHome .azSee{color:#0a4fe0;font-weight:700;font-size:15px}
#azHome .azDet{background:#f5f8fe;border-radius:12px;padding:16px;margin:0 0 14px;display:grid;grid-template-columns:1fr 1fr;gap:24px}
#azHome h4{margin:0 0 10px;font-size:16px}
#azHome .azCols{display:flex;gap:4px;align-items:flex-end}
#azHome .azCol{flex:1 1 0;max-width:44px;min-width:0;text-align:center;position:relative}
#azHome .azCol em{display:block;font-style:normal;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
#azHome .azCol i{display:flex;align-items:flex-end;justify-content:center;height:84px;border-bottom:1px solid #9fb0d4;margin:3px 0}
#azHome .azCol u{display:block;width:100%;max-width:24px;background:#0a4fe0;border-radius:4px 4px 0 0}
#azHome .azCol span{font-size:13px;color:#4a5a80}
#azHome .azCol:hover::after{content:attr(data-tip);position:absolute;z-index:5;bottom:100%;left:50%;transform:translateX(-50%);background:#10214d;color:#fff;border-radius:8px;padding:6px 10px;font-size:13px;white-space:nowrap;pointer-events:none}
#azHome .azCol:first-child:hover::after{left:0;transform:none}
#azHome .azCol:last-child:hover::after{left:auto;right:0;transform:none}
#azHome .azBar{display:grid;grid-template-columns:92px 1fr 40px;gap:10px;align-items:center;font-size:15px;margin-bottom:8px}
#azHome .azBar i{display:block;height:14px}
#azHome .azBar u{display:block;height:100%;background:#0a4fe0;border-radius:0 4px 4px 0}
#azHome .azBar b{text-align:right;font-variant-numeric:tabular-nums}
#azHome .azAll{margin-bottom:16px}
#azHome .azAll .azCols{margin-top:14px}
#azHome .azEmpty{padding:26px 0;text-align:center;color:#4a5a80;border-top:1px solid #e6ecf8}
body[data-azn] #adminNav:not(.hidden){display:flex;flex-direction:column}
body[data-azn] #adminNav .navItem{order:8}
body[data-azn] #adminNav .navItem[data-page=adminDashboard]{order:1}
body[data-azn] #adminNav .navItem[data-page=members]{order:2}
body[data-azn] #adminNav .navItem[data-page=adminLeads]{order:3}
body[data-azn] #adminNav .navItem[data-page=checklists]{order:4}
body[data-azn] #adminNav .navItem.mobileLogout{order:9}
body[data-azn=short] #adminNav .navItem.azSub:not(.active){display:none!important}
#azMoreNav{display:none;order:5}
body[data-azn] #azMoreNav{display:block;width:auto;text-align:left;font:inherit;color:inherit;background:none;border:0;opacity:.85;cursor:pointer}
@media(max-width:720px){
#azHome .azTabs{gap:8px}#azHome .azTab{padding:12px 10px}#azHome .azTab b{font-size:28px}#azHome .azTab span{font-size:14px;line-height:1.25;display:block}
#azHome .azPanel{padding:16px}#azHome .azDet{grid-template-columns:1fr;padding:14px}#azHome .azHead{flex-direction:column;gap:4px}#azHome a.azWa{padding:8px 14px}
}
`;
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(m){return '&#'+m.charCodeAt(0)+';'})}
function get(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function admin(){try{return currentRole==='admin'}catch(e){return false}}
function all(){try{return Array.isArray(members)?members:[]}catch(e){return []}}
function iso(back){var x=new Date(Date.now()-back*864e5);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')}
function phone(w){var n=String(w||'').replace(/\D/g,'');if(!n)return '';if(n.indexOf('0')===0)n='62'+n.slice(1);else if(n.indexOf('62')!==0)n='62'+n;return n.length>=10?n:''}
function tasks(d){return (window.tasksForDay&&window.tasksForDay(d))||[]}
function sent(){try{var o=JSON.parse(get('azSent','{}'));return o&&o.d===iso(0)?o:{d:iso(0),x:{}}}catch(e){return {d:iso(0),x:{}}}}
function msg(k){return get('azMsg_'+k,'')||G[k].m}
function doneOf(m,d){var n=tasks(d).length,st=(m.checks||{})[d]||{},c=0;for(var i=0;i<n;i++)if(st[i]===true)c++;return {c:c,n:n}}
function cols(a){return '<div class="azCols" role="img" aria-label="'+esc(a.map(function(c){return c.tip}).join('; '))+'">'+a.map(function(c){return '<div class="azCol" data-tip="'+esc(c.tip)+'"><em>'+c.t+'</em><i><u style="height:'+(c.v*100).toFixed(1)+'%"></u></i><span>'+c.x+'</span></div>'}).join('')+'</div>'}
function overall(){
  var a=[],max=1,d;for(d=1;d<=14;d++){var k=S.rows.filter(function(r){var x=doneOf(r.m,d);return x.n&&x.c>=x.n}).length;a.push([d,k]);max=Math.max(max,k)}
  var mulai=S.rows.filter(function(r){return r.g!=='belum'}).length;
  return '<div class="azPanel azAll"><h3 style="margin:0 0 2px;font-size:20px">Berapa member yang menyelesaikan tiap hari?</h3><p>'+mulai+' dari '+S.rows.length+' member pernah mulai. Grafik Hari 1 sampai 14, dihitung dari daftar tugas yang berlaku sekarang.</p>'
  +cols(a.map(function(x){return {x:x[0],t:x[1],v:x[1]/max,tip:'Hari '+x[0]+': '+x[1]+' member selesai'}}))+'</div>';
}
function detail(r){
  var m=r.m,to=Math.max(7,r.d),a=[],d;for(d=Math.max(1,to-13);d<=to;d++){var x=doneOf(m,d);a.push({x:d,t:x.c+'/'+x.n,v:x.n?x.c/x.n:0,tip:'Hari '+d+': '+x.c+' dari '+x.n+' tugas'})}
  var log=m.activityLog||[],sum=function(k){return log.reduce(function(n,y){return n+Number(y[k]||0)},0)};
  var b=[['Japri',sum('japri')],['Follow-up',sum('follow')],['Percakapan',sum('conv')],['Penawaran',sum('offer')],['Lead dicatat',(m.leads||[]).length],['Closing',(m.closingData||[]).length]];
  var max=Math.max.apply(null,b.map(function(y){return y[1]})),last=log.map(function(y){return String(y.date||'')}).sort().pop();
  return '<div class="azDet"><div><h4>Tugas selesai per hari program</h4>'+cols(a)+'</div><div><h4>Aktivitas jualan yang dilaporkan</h4>'
  +(max?b.map(function(y){return '<div class="azBar"><span>'+y[0]+'</span><i><u style="width:'+(y[1]/max*100).toFixed(1)+'%"></u></i><b>'+y[1]+'</b></div>'}).join(''):'<p>Belum ada aktivitas yang dilaporkan.</p>')
  +(last?'<p>Laporan terakhir: '+esc(last.split('-').reverse().join('/'))+'</p>':'')+'</div></div>';
}
function model(){
  var a=all().filter(function(m){return m.role!=='super_admin'&&m.role!=='admin'}),ok=a.filter(function(m){return m.status==='approved'}),seen={};
  ok.forEach(function(m){var p=phone(m.wa);if(p)seen[p]=(seen[p]||0)+1});
  var from=iso(6),rep=0,baru=0,lead=0,trx=0,pax=0;
  var rows=ok.map(function(m){
    var d=Math.min(60,Math.max(1,Number(m.day||1))),n=tasks(d).length,ck=m.checks||{},st=ck[d]||{},c=0,i;
    for(i=0;i<n;i++)if(st[i]===true)c++;
    var any=d>1||Object.keys(ck).some(function(k){var s=ck[k]||{};return Object.keys(s).some(function(i){return s[i]===true})});
    var ls=m.leads||[],cl=m.closingData||[],nl=ls.filter(function(x){return String(x.date||'')>=from}).length;
    if(nl||(m.activityLog||[]).some(function(x){return String(x.date||'')>=from}))rep++;
    baru+=nl;lead+=ls.length;trx+=cl.length;cl.forEach(function(x){pax+=Number(x.pax||0)});
    var p=phone(m.wa);
    return {m:m,id:String(m.id),name:m.name||'(tanpa nama)',p:p,d:d,n:n,c:c,dup:p&&seen[p]>1,g:!any?'belum':(n&&c>=n&&d<60?'siap':'bantu')};
  });
  return {rows:rows,pend:a.filter(function(m){return m.status==='pending'}).length,rep:rep,baru:baru,lead:lead,trx:trx,pax:pax};
}
function list(){
  var x=sent().x,q=S.q.trim().toLowerCase();
  return S.rows.filter(function(r){return (q||S.tab==='semua'||r.g===S.tab)&&(!q||r.name.toLowerCase().indexOf(q)>=0||r.p.indexOf(q.replace(/^0/,''))>=0)})
    .sort(function(a,b){return (x[a.id]?1:0)-(x[b.id]?1:0)||b.d-a.d||(b.n?b.c/b.n:0)-(a.n?a.c/a.n:0)||a.name.localeCompare(b.name)});
}
function link(r){var k=S.tab==='semua'||S.q.trim()?r.g:S.tab;
  return 'https://wa.me/'+r.p+'?text='+encodeURIComponent(msg(k).split('[nama]').join(r.name.trim().split(/\s+/)[0]).split('[hari]').join(r.d))}
function drawList(){
  var el=document.getElementById('azList');if(!el)return;var L=list(),x=sent().x;
  el.innerHTML=(L.length?L.slice(0,S.n).map(function(r){
    var s=r.g==='belum'?'Belum mulai':'Hari '+r.d+', '+r.c+' dari '+r.n+' tugas selesai';
    if(r.dup)s+=' · nomor dipakai lebih dari 1 akun';if(x[r.id])s+=' · WhatsApp dibuka '+x[r.id];
    return '<div class="azRow'+(x[r.id]?' done':'')+'"><div class="azWho"><button type="button" data-z="open" data-v="'+esc(r.id)+'" aria-expanded="'+(S.open===r.id)+'"><b>'+esc(r.name)+'</b>'+(r.g==='belum'?'':'<span class="azTrack"><u style="width:'+(r.n?r.c/r.n*100:0).toFixed(1)+'%"></u></span>')+'<small>'+esc(s)+'</small> <span class="azSee">'+(S.open===r.id?'Tutup grafik':'Lihat grafik')+'</span></button></div>'+(r.p?'<a class="azWa" target="_blank" rel="noopener" data-id="'+esc(r.id)+'" href="'+esc(link(r))+'" aria-label="WhatsApp '+esc(r.name)+'">WhatsApp</a>':'<small>Nomor tidak valid</small>')+'</div>'+(S.open===r.id?detail(r):'')}).join('')
    :'<div class="azEmpty">'+(S.q.trim()?'Tidak ada member yang cocok.':'Tidak ada member di kelompok ini.')+'</div>')
    +(L.length>S.n?'<button type="button" class="azMore" data-z="more">Tampilkan '+Math.min(PER,L.length-S.n)+' lagi (sisa '+(L.length-S.n)+')</button>':'');
}
function draw(){
  var M=model(),g=G[S.tab],cnt=function(k){return M.rows.filter(function(r){return r.g===k}).length};S.rows=M.rows;
  home.innerHTML='<div class="azTop"><div><h2>Siapa yang dihubungi hari ini?</h2><p>'+M.rows.length+' member aktif. Mulai dari yang paling dekat untuk lanjut.</p></div></div>'
  +(M.pend?'<div class="azWarn"><span>'+M.pend+' pendaftaran menunggu persetujuan</span><button type="button" class="azLink" data-z="members">Periksa</button></div>':'')
  +'<div class="azTabs">'+['siap','bantu','belum'].map(function(k){return '<button type="button" class="azTab" data-z="tab" data-v="'+k+'" aria-pressed="'+(S.tab===k)+'"><b>'+cnt(k)+'</b><span>'+G[k].t+'</span></button>'}).join('')+'</div>'
  +'<div class="azSales"><span>7 hari terakhir: <b>'+M.rep+'</b> member lapor, <b>'+M.baru+'</b> lead baru</span><span>Total: <b>'+M.lead+'</b> lead, <b>'+M.trx+'</b> transaksi closing (<b>'+M.pax+'</b> jamaah)</span></div>'
  +overall()+'<div class="azPanel"><div class="azHead"><div><h3>'+g.t+'</h3><p>'+g.d+'</p></div>'+(S.tab==='semua'?'':'<button type="button" class="azLink" data-z="tab" data-v="semua">Lihat semua member</button>')+'</div>'
  +'<input type="search" id="azQ" aria-label="Cari member" placeholder="Cari nama atau nomor dari semua member" value="'+esc(S.q)+'">'
  +(S.tab==='semua'?'':'<details><summary>Lihat atau ubah pesan WhatsApp</summary><textarea id="azMsg" aria-label="Pesan WhatsApp">'+esc(msg(S.tab))+'</textarea><p>[nama] dan [hari] terisi otomatis. <button type="button" class="azLink" data-z="reset">Kembalikan pesan awal</button></p></details>')
  +'<div id="azList"></div></div>';
  drawList();
}
function sig(){var a=all(),t='';for(var i=0;i<a.length;i++){var m=a[i];t+=m.id+m.day+m.status+JSON.stringify(m.checks||{}).length+'.'+(m.leads||[]).length+'.'+(m.closingData||[]).length+'.'+(m.activityLog||[]).length}
  for(var d=1;d<=60;d++)t+='|'+tasks(d).length;return t}
function nav(on){
  var n=document.getElementById('adminNav');if(!n)return;
  if(!on){document.body.removeAttribute('data-azn');return}
  document.body.setAttribute('data-azn',S.more?'all':'short');
  n.querySelectorAll('.navItem[data-page]').forEach(function(e){var k=MAIN[e.dataset.page];
    if(k){if(e.textContent!==k)e.textContent=k}else if(!e.classList.contains('azSub'))e.classList.add('azSub')});
  var b=document.getElementById('azMoreNav');
  if(!b||b.parentNode!==n){b=document.createElement('button');b.id='azMoreNav';b.type='button';b.className='navItem';b.onclick=function(e){e.stopPropagation();S.more=!S.more;tick()};n.appendChild(b)}
  var t=S.more?'Tutup lainnya':'Lainnya';if(b.textContent!==t)b.textContent=t;b.setAttribute('aria-expanded',String(S.more));
}
function tick(){
  var on=admin();
  if(!on){document.body.removeAttribute('data-az');nav(false);return}
  document.body.setAttribute('data-az','home');nav(true);
  var p=document.getElementById('page-adminDashboard');
  if(!p||!p.classList.contains('active')||!all().length||!tasks(1).length)return;
  var f=document.activeElement;if(f&&(f.id==='azQ'||f.id==='azMsg'))return;
  var s=sig();if(s!==S.sig){S.sig=s;draw()}
}
var Z={
  tab:function(v){S.tab=v;S.q='';S.n=PER;draw()},
  open:function(v){S.open=S.open===v?'':v;drawList()},
  more:function(){S.n+=PER;drawList()},
  members:function(){window.showPage('members')},
  reset:function(){put('azMsg_'+S.tab,'');document.getElementById('azMsg').value=G[S.tab].m;drawList()}
};
function boot(){
  var p=document.getElementById('page-adminDashboard');if(!p)return;
  var st=document.createElement('style');st.id='adminMudahV34';st.textContent=CSS;document.head.appendChild(st);
  home=document.createElement('div');home.id='azHome';home.innerHTML='<p>Memuat data member...</p>';p.insertBefore(home,p.firstChild);
  home.addEventListener('click',function(e){
    var w=e.target.closest('a.azWa');
    if(w){var o=sent(),t=new Date();o.x[w.dataset.id]=String(t.getHours()).padStart(2,'0')+'.'+String(t.getMinutes()).padStart(2,'0');put('azSent',JSON.stringify(o));setTimeout(function(){drawList()},400);return}
    var z=e.target.closest('[data-z]');if(z&&Z[z.dataset.z])Z[z.dataset.z](z.dataset.v)});
  home.addEventListener('input',function(e){if(e.target.id==='azQ'){S.q=e.target.value;S.n=PER;drawList()}if(e.target.id==='azMsg'){put('azMsg_'+S.tab,e.target.value);drawList()}});
  setInterval(function(){tick()},800);tick();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
