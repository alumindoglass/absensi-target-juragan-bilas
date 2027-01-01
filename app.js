{
const ITEMS=[
['1A1',1,'Gol 1 A. Dasar & Kebersihan','Buka-tutup toko sesuai SOP (foto buka/tutup, matikan listrik)','Praktik buka dan tutup toko','Foto buka/tutup terkirim, listrik dimatikan, semua langkah SOP urut'],
['1A2',1,'Gol 1 A. Dasar & Kebersihan','Sortir sepatu Dirty / Wash / Dry / Done, tidak tertukar','Menyortir 10 pasang campuran','Semua masuk rak yang benar, tidak ada yang tertukar'],
['1A3',1,'Gol 1 A. Dasar & Kebersihan','Lepas dan pasang tali & insole tanpa merusak','Melepas lalu memasang kembali tali dan insole 3 pasang','Tali, insole, dan lem tidak rusak; terpasang kembali rapi di pasangan yang benar'],
['1A4',1,'Gol 1 A. Dasar & Kebersihan','Dry brush debu & kotoran kering dengan benar','Dry brush 2 pasang','Debu dan tanah kering hilang sebelum basah, sikat sesuai bahan'],
['1A5',1,'Gol 1 A. Dasar & Kebersihan','Cuci ember, sikat, dan bersihkan area kerja sampai bersih','Membersihkan alat dan area setelah shift','Ember dan sikat bersih, area kering, alat kembali ke tempatnya'],
['1B1',1,'Gol 1 B. Cuci Dasar','Cuci metode wet & semi dry sesuai SOP (bilas sampai busa hilang, tanpa residu)','Mencuci 2 pasang (1 wet, 1 semi dry)','Bilas sampai busa hilang, tidak ada residu atau noda sabun'],
['1B2',1,'Gol 1 B. Cuci Dasar','Cuci sepatu sandal, sandal, & tas','Mencuci 1 sandal dan 1 tas','Bersih merata, bentuk tidak berubah, bahan tidak rusak'],
['1B3',1,'Gol 1 B. Cuci Dasar','Cuci helm half face & full face sesuai SOP','Mencuci 1 helm','Busa/padding bersih dan kering, visor tidak tergores, tidak bau'],
['1B4',1,'Gol 1 B. Cuci Dasar','Mengeringkan dan menata sepatu sesuai SOP','Mengeringkan dan menata hasil cuci','Diangin-anginkan tanpa matahari langsung, ditata rapi di rak Done'],
['1B5',1,'Gol 1 B. Cuci Dasar','Kerja tanpa diawasi, target minimal 9–12 pasang/hari','Diamati selama 3 hari kerja','Rata-rata minimal 9 pasang/hari tanpa komplain dan tanpa cuci ulang'],
['1B6',1,'Gol 1 B. Cuci Dasar','Paham larangan: tidak sikat kawat ke upper, tidak jemur matahari langsung','Tanya jawab lisan dan pengamatan','Bisa menyebut larangan dan alasannya; tidak pernah melanggar selama masa tes'],
['1C1',1,'Gol 1 C. Administrasi Dasar','Buat nota lengkap dengan foto before 6 angle & bukti bayar','Membuat nota untuk 2 order','Data lengkap, 6 foto (depan, belakang, kiri, kanan, atas, sol), bukti bayar terlampir'],
['1C2',1,'Gol 1 C. Administrasi Dasar','Update pekerjaan','Mengubah status order di sistem','Status sesuai kondisi barang sebenarnya, tidak terlambat'],
['1C3',1,'Gol 1 C. Administrasi Dasar','Transfer & validasi','Mencatat dan memeriksa pembayaran','Nominal dan nama cocok dengan mutasi, tercatat di nota'],
['1C4',1,'Gol 1 C. Administrasi Dasar','Rekap harian','Membuat rekap 1 hari','Jumlah order, uang masuk, dan stok barang di toko cocok'],
['2A1',2,'Gol 2 A. Cuci Lanjutan','Cuci sepatu semua jenis bahan','Mencuci 3 bahan berbeda (mis. kanvas, kulit, mesh/knit)','Metode dan sabun tepat per bahan, tidak luntur atau rusak'],
['2A2',2,'Gol 2 A. Cuci Lanjutan','Cuci topi & topi rewhitening','Mencuci 1 topi, rewhitening 1 topi putih','Bentuk topi tidak berubah, putih merata'],
['2B1',2,'Gol 2 B. Treatment Khusus','Treatment suede, aniline, nubuck (sikat khusus, air minimal)','Treatment 1 pasang bahan sensitif','Sikat khusus, air minimal, bulu bahan tidak rusak, warna tidak belang'],
['2B2',2,'Gol 2 B. Treatment Khusus','Cuci heels biasa & heels payet','Mencuci 1 heels biasa dan 1 heels payet','Payet tidak lepas, hak dan lem tetap kuat'],
['2B3',2,'Gol 2 B. Treatment Khusus','Unyellowing & rewhitening','Treatment 1 midsole kuning','Kuning berkurang jelas, putih merata, tidak ada bercak'],
['2C1',2,'Gol 2 C. Mandiri & Tanggung Jawab','Kerja tanpa diawasi, target minimal 12–15 pasang/hari','Diamati selama 3 hari kerja','Rata-rata minimal 12 pasang/hari tanpa komplain'],
['2C2',2,'Gol 2 C. Mandiri & Tanggung Jawab','QC hasil cucian sendiri sebelum masuk rak Bersih','Pengamatan dan cek acak 5 pasang','Tidak ada sepatu bermasalah yang lolos ke rak Bersih'],
['2C3',2,'Gol 2 C. Mandiri & Tanggung Jawab','Handle komplain ringan (noda sisa, bau) dan cuci ulang','Menangani 1 komplain (nyata atau simulasi)','Sopan, cari penyebab, cuci ulang sampai customer puas'],
['2C4',2,'Gol 2 C. Mandiri & Tanggung Jawab','Ajari Level 1 cara cuci dasar','Mengajari 1 karyawan Level 1','Penjelasan benar dan urut sesuai SOP, murid bisa mempraktikkan'],
['2C5',2,'Gol 2 C. Mandiri & Tanggung Jawab','Hitung stok sabun / sikat dan lapor kalau mau habis','Membuat laporan stok','Jumlah sesuai fisik, lapor sebelum stok habis'],
['3A1',3,'Gol 3 A. Master Semua Layanan','Lulus semua ceklis Level 1 & 2 (tanpa kecuali)','Otomatis dari data','Semua ceklis Level 1 dan 2 sudah lulus'],
['3A2',3,'Gol 3 A. Master Semua Layanan','Repaint / touch-up & sepatu rewhitening (rata, tidak belang)','Repaint atau touch-up 1 pasang','Hasil rata, tidak belang, cat tidak retak atau mengelupas'],
['3A3',3,'Gol 3 A. Master Semua Layanan','Reglue ringan / perbaikan lem','Reglue 1 pasang','Lem kuat, rapi, tidak ada sisa lem terlihat'],
['3A4',3,'Gol 3 A. Master Semua Layanan','Handle sepatu premium / limited / bahan sensitif','Menangani 1 pasang premium','Perlakuan khusus diterapkan, tanpa kerusakan, customer diberi tahu risikonya'],
['3A5',3,'Gol 3 A. Master Semua Layanan','Tentukan treatment yang benar dari foto / lihat sepatu','Menilai 5 foto atau pasang sepatu','5 dari 5 treatment tepat, termasuk bahan dan risikonya'],
['3B1',3,'Gol 3 B. QC & Quality Control','Jadi QC akhir semua sepatu sebelum diserahkan ke customer','Menjadi QC akhir selama 3 hari','Tidak ada komplain kualitas yang lolos selama masa tes'],
['3B2',3,'Gol 3 B. QC & Quality Control','Buat laporan komplain: penyebab, siapa yang cuci, solusinya','Membuat 1 laporan komplain','Berisi penyebab, siapa yang mencuci, dan solusi'],
['3B3',3,'Gol 3 B. QC & Quality Control','Putuskan: cuci ulang / refund / ganti rugi','Studi kasus dari Manajer (3 kasus)','Keputusan masuk akal, adil untuk customer dan toko, sesuai kebijakan'],
['3C1',3,'Gol 3 C. Trainer & Leader','Melatih Level 1 sampai lulus ujian, dan menilai Level 2','Melatih 1 karyawan sampai lulus Level 1','Murid lulus tes Manajer; penilaian Level 2 cocok dengan penilaian Manajer'],
['3C2',3,'Gol 3 C. Trainer & Leader','Buat jadwal cuci harian (siapa cuci apa, prioritas express)','Membuat jadwal 3 hari','Pembagian kerja jelas, order express didahulukan, target tercapai'],
['3C3',3,'Gol 3 C. Trainer & Leader','Handle komplain berat langsung di toko / WA','Menangani 1 komplain berat','Tenang, solusi jelas, tidak ada eskalasi ke owner'],
['3C4',3,'Gol 3 C. Trainer & Leader','Jadi penanggung jawab toko saat kepala toko tidak ada','Memegang toko minimal 1 hari penuh','Operasional, uang, dan laporan beres tanpa masalah'],
['3C5',3,'Gol 3 C. Trainer & Leader','Usulkan perbaikan SOP / sabun / alat baru (bersifat diskusi)','Menyerahkan 1 usulan tertulis','Ada masalah, usulan, dan alasan; bisa dijalankan']
].map(a=>({id:a[0],lv:a[1],cat:a[2],t:a[3],test:a[4],std:a[5],auto:a[0]==='3A1'}));
const BY=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
const GOLS=[...new Set(ITEMS.map(i=>i.id.slice(0,2)))].map(code=>{const its=ITEMS.filter(i=>i.id.slice(0,2)===code);return{code,lv:its[0].lv,cat:its[0].cat,its}});
const GOLOF=id=>GOLS.findIndex(g=>g.code===id.slice(0,2));
const golLabel=g=>'Gol '+g.code[0]+' '+g.code[1];
const LVNAME=['Belum ada level','Level 1','Level 2','Level 3'];
const SCORE=[null,'Belum bisa','Hampir','Bisa','Mahir'];
const RETEST=7,GAP=14; // GAP: jeda minimal (hari) sejak golongan sebelumnya lulus
const TARGET=10,BONUS=3000,BONUS_LAMA=5000,BONUS_MULAI='2026-12-27';
const rupiah=n=>'Rp '+Number(n||0).toLocaleString('id-ID');
const BLNF=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ymd(new Date());
const parseYmd=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const addDays=(s,n)=>{const d=parseYmd(s);d.setDate(d.getDate()+n);return ymd(d)};
const BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const fdate=s=>{if(!s)return '';const d=parseYmd(String(s).slice(0,10));let o=d.getDate()+' '+BLN[d.getMonth()]+' '+d.getFullYear();const t=String(s).slice(11,16);return t?o+', '+t:o};

const S={hp:null,kerja:{list:[],pend:[]},dj:null,iz:{cfg:{jenis:[],salah:[]},kuota:{},rows:[],sp:[]},izt:'d',jd:{cfg:{mulai:'9999-12-31',batas:'17:00',ingat:1,maju:3},weeks:[],req:[]},jw:'',jf:null,lb:{cfg:{jam:0,makan:0,lebih:3},rows:[]},abs:{cfg:{outlet:[],titik:{},radius:10,tol:5,shift:{}},rows:[]},absDay:'',exp:{cfg:[],rows:[],ords:[],now:''},expAt:0,perf:{cfg:{hari:TARGET,minggu:TARGET*6,libur:4,gol:30},sebab:[],lv:{},tasks:[],reps:[],reviews:[],reports:[]},pk:'harian',pp:{},wall:false,pay:{lock:false,rates:[],slips:[]},payMonth:'',daily:[],srvToday:'',month:'',init:false,auth:null,names_:[],busy:false,me:null,mgr:false,own:false,canWrite:true,view:null,tab:'req',req:[],res:[],staff:[],names:{},open:{},loaded:{req:false,res:false,staff:false},stale:false,detail:null};

function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>t.hidden=true,3200)}

// ---- derived data ----
function latest(uid,item){let b=null;for(const r of S.res){if(r.uid===uid&&r.item===item&&(!b||r.ts>b.ts))b=r}return b}
function passedReal(uid,item){const l=latest(uid,item);return !!(l&&l.score>=3)}
function levelOf(uid){let L=0;for(const lv of [1,2,3]){const ok=ITEMS.filter(i=>i.lv===lv&&!i.auto).every(i=>passedReal(uid,i.id));if(ok)L=lv;else break}return L}
function passed(uid,item){if(BY[item].auto)return levelOf(uid)>=2;return passedReal(uid,item)}
function golDone(uid,g){return g.its.every(i=>passed(uid,i.id))}
function curGol(uid){return GOLS.find(g=>!golDone(uid,g))||null}
// tanggal mulai boleh mengajukan golongan yang sedang dijalani ('' = sudah boleh)
function golOpen(uid){
  const n=GOLS.indexOf(curGol(uid));if(n<0)return'';if(!n){const o=S.perf.lv[uid]?.open||'';return o>tdy()?o:''}let done='';
  for(const i of GOLS[n-1].its){let d='';for(const r of S.res.filter(r=>r.uid===uid&&r.item===i.id).sort((a,b)=>b.ts-a.ts)){if(r.score<3)break;d=r.date}if(d>done)done=d}
  const o=done?addDays(done,GAP):'';return o>tdy()?o:'';
}
const NOSTART='9999-12-31';
const startOf=uid=>S.staff.find(s=>s.id===uid)?.start||'';
const sejak=uid=>(startOf(uid)>tdy()?'mulai ':'sejak ')+fdate(startOf(uid));
const openTxt=uid=>golOpen(uid)===NOSTART?'Menunggu Manajer mengisi masa kerja':'Bisa diajukan mulai '+fdate(golOpen(uid));
function masa(uid){
  const s=startOf(uid);if(!s)return'';if(s>tdy())return'belum mulai bekerja';const a=parseYmd(s),b=parseYmd(tdy());let m=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth();if(b.getDate()<a.getDate())m--;
  if(m<1)return Math.max(0,Math.round((b-a)/864e5))+' hari';const y=Math.floor(m/12);return [y?y+' tahun':'',m%12?m%12+' bulan':''].filter(Boolean).join(' ');
}
function posLabel(uid){const g=curGol(uid);return g?'Sedang di '+golLabel(g)+' ('+g.cat.replace(/^Gol \d [ABC]\. /,'')+')':'Semua golongan selesai'}
function progress(uid,lv){const its=ITEMS.filter(i=>i.lv===lv);return{done:its.filter(i=>passed(uid,i.id)).length,total:its.length}}
function openReqs(uid){return S.req.filter(r=>r.uid===uid&&(r.status==='diajukan'||r.status==='dijadwalkan'))}
function status(uid,item){
  const it=BY[item];
  if(passed(uid,item)){const l=latest(uid,item);return{k:'ok',txt:'Lulus',sub:l?fdate(l.date)+(l.by?' · '+nm(l.by):''):'Otomatis'}}
  if(it.auto)return{k:'none',txt:'Otomatis',sub:'Lulus saat Level 1 & 2 selesai'};
  if(openReqs(uid).some(r=>(r.items||[]).includes(item)))return{k:'wait',txt:'Menunggu tes',sub:''};
  const l=latest(uid,item);
  const cg=curGol(uid);if(!l&&cg&&GOLOF(item)>GOLS.indexOf(cg)){const pg=GOLS[GOLOF(item)-1];return{k:'none',txt:'Terkunci',sub:'Selesaikan '+golLabel(pg)+' dulu'}}
  if(!l&&cg&&golOpen(uid))return{k:'none',txt:'Terkunci',sub:openTxt(uid)};
  if(l){const nx=addDays(l.date,RETEST);return{k:'bad',txt:'Belum lulus (skor '+l.score+')',sub:(nx>today()?'Tes ulang mulai '+fdate(nx):'Boleh tes ulang')+(l.note?' · '+l.note:''),until:nx}}
  return{k:'none',txt:'Belum dites',sub:''};
}
function eligible(uid){
  const g=curGol(uid);if(!g||golOpen(uid))return[];
  return g.its.filter(i=>!i.auto).filter(i=>{const s=status(uid,i.id);return s.k==='none'||(s.k==='bad'&&s.until<=today())});
}
function nm(id){if(id&&id===S.me&&!S.names[id])return 'Saya';return S.names[id]||'Karyawan'}
function staffIds(){return S.staff.filter(s=>s.role==='Karyawan'&&s.active!==false).map(s=>s.id)}
async function loadNames(ids){return;if(!S.user||!S.user.profiles)return;const need=ids.filter(i=>i&&!(i in S.names));if(!need.length)return;try{const ps=await S.user.profiles(need);let ch=false;for(const id of need){const n=ps&&ps[id]&&ps[id].name;S.names[id]=n||'';if(n)ch=true}if(ch)render()}catch(e){}}

// ---- render ----
function render(){
  const app=$('#app');
  if(!S.init){app.innerHTML='<p class="muted">Memuat data…</p>';return}
  if(!S.auth){$('#who').textContent='';$('#tabs').innerHTML='';document.body.classList.remove('hasnav');if(!$('#login'))app.innerHTML=vLogin();return}
  const ready=S.loaded.req&&S.loaded.res;
  $('#who').textContent=(S.mgr?'Manajer':S.own?'Owner':'Karyawan')+(S.me?' · '+nm(S.me):'');
  const pend=S.req.filter(r=>r.status==='diajukan'||r.status==='dijadwalkan').length;const tabs=S.view!=='mgr'?[['home','Menu',ordOpen().length+spNew().length],['tes','Tes Level'],['target','Target Harian'],['pay','Gaji Saya']]:S.own?[['dash','Dashboard',ordOpen().length],['target','Performa',openWork().length],['jadwal','Jadwal',jdDue().length],['lembur','Lembur'],['izin','Izin & SP',izWait().length+spIngat().n],['pay','Gaji'],['kasbon','Kasbon',kbWait().length],['staff','Karyawan'],['guide','Panduan'],['video','Video']]:[['req','Pengajuan',pend],['dash','Dashboard',ordOpen().length],['target','Performa',openWork().length+expWait().length],['jadwal','Jadwal',jdDue().length+jdWait().length],['lembur','Lembur',lbWait().length],['izin','Izin & SP',izWait().length+spIngat().n],['pay','Gaji'],['staff','Karyawan'],['guide','Panduan'],['video','Video']];
  let th=tabs.map(t=>`<button data-tab="${t[0]}" aria-current="${S.tab===t[0]}">${esc(t[1])}${t[2]?`<span class="badge">${t[2]}</span>`:''}</button>`).join('');
  th+=`<button data-act="logout">Keluar</button>`;
  $('#tabs').innerHTML=th;document.body.classList.toggle('hasnav',!!th);
  const keepScroll=window.scrollY;
  let h=S.stale?'<div class="note">Koneksi bermasalah, tampilan mungkin belum terbaru. Data dicoba lagi otomatis.</div>':'';
  if(!ready){app.innerHTML=h+'<p class="muted">Memuat data…</p>';return}
  h+=jdAlert()+spAlert()+ordAlert()+kbAlert();
  if(S.view==='mgr'){h+=S.detail?vDetail(S.detail):S.tab==='hapus'&&S.hp?vHapus():S.tab==='staff'?vStaff():S.tab==='guide'?vGuide():S.tab==='video'?vVideo():S.tab==='dash'?vDash():S.tab==='target'?vPerf():S.tab==='lembur'?lbBoss():S.tab==='jadwal'?vJadwal():S.tab==='izin'?vIzin():S.tab==='pay'?vPayMgr():S.tab==='kasbon'&&S.own?kbBoss():vReqs();if(!S.detail)h+=hpLink()}
  else h+=(['home','target','express','pay','info'].includes(S.tab)?potNote():'')+(S.tab==='tes'?vEmp():S.tab==='target'?vTarget():S.tab==='pay'?vPayMine():S.tab==='info'?vInfo():S.tab==='video'?vVideo():S.tab==='express'?vExpress():S.tab==='absen'?vAbsen():S.tab==='lembur'?vLembur():S.tab==='jadwal'?vJadwalEmp():S.tab==='izin'?vIzin():S.tab==='kasbon'?vKasbon():vHome());
  if(S.tab==='video'&&!S.detail&&$('#vid'))return; // jangan gambar ulang, supaya video yang sedang diputar tidak terhenti
  const sel=[...document.querySelectorAll('#app .pick input:checked')].map(x=>x.value);
  const draft={pref:$('#pref')?.value,note:$('#rnote')?.value,dnote:$('#dNote')?.value,dday:$('#dDay')?.value,x:[].map(i=>[i,$(i)?.value])};
  app.innerHTML=h;
  for(const v of sel){const x=document.querySelector(`#app .pick input[value="${v}"]`);if(x){x.checked=true;x.closest('.pick').classList.add('on')}}
  if(draft.pref&&$('#pref'))$('#pref').value=draft.pref;if(draft.dday&&$('#dDay')&&draft.dday===$('#dDay').value){if(draft.dnote!=null&&$('#dNote'))$('#dNote').value=draft.dnote}if(draft.note&&$('#rnote'))$('#rnote').value=draft.note;
  for(const [i,v] of draft.x)if(v&&$(i)){$(i).value=v;if($(i).selectedIndex===-1)$(i).selectedIndex=0}
  updSubmit();window.scrollTo(0,keepScroll);
}

function stepsHtml(uid){
  const L=levelOf(uid);
  return '<div class="steps">'+[1,2,3].map(lv=>{const p=progress(uid,lv);const pc=Math.round(p.done/p.total*100);return `<div class="step ${L>=lv?'done':''}"><b>Level ${lv}</b>${p.done}/${p.total} ceklis<div class="bar"><i style="width:${pc}%"></i></div></div>`}).join('')+'</div>';
}

// ---- target harian ----
function tdy(){return S.srvToday||today()}
function curMonth(){return S.month||tdy().slice(0,7)}
function dayOf(uid,date){return S.daily.find(d=>d.uid===uid&&d.date===date)}
// Insentif bulanan: total cucian sebulan di atas target bulanan. Harus sama dengan BULANAN di Code.gs
const BULANAN=100000;
const bulanTgt=m=>{const p=m.split('-').map(Number);return(new Date(p[0],p[1],0).getDate()-(S.perf.cfg.libur||4))*TARGET};
function bulanOf(uid,m){const n=monthSum(uid,m).tot,tgt=bulanTgt(m);return{n,tgt,rp:n>tgt?BULANAN:0}}
const bulanNote=x=>`Total ${x.n} pcs, target ${x.tgt} pcs`;
const bonusRp=d=>d<BONUS_MULAI?BONUS_LAMA:BONUS,bonusNote=m=>m===BONUS_MULAI.slice(0,7)?` Sebelum ${fdate(BONUS_MULAI)} tarifnya ${rupiah(BONUS_LAMA)}.`:'';
function bonusOf(q,d=tdy()){return Math.max(0,q-TARGET)*bonusRp(d)}
// Potongan insentif selama SP berlaku. Hitungannya sama dengan spPot_ di Code.gs
const potSp=(uid,d)=>d<(S.iz.cfg.potMulai||'9')?0:S.iz.sp.reduce((a,r)=>r.uid===uid&&spIsSP(r)&&!r.off&&r.d<=d&&r.until>=d?Math.max(a,+r.k.slice(2)):a,0);
const potPct=n=>n?S.iz.cfg.pot['sp'+n]:0,potCut=(rp,uid,d)=>Math.round(rp*potPct(potSp(uid,d))/100);
function potOf(uid,m){
  const sp=new Set(),f=(rp,d)=>{const x=potCut(rp,uid,d);if(x)sp.add(potSp(uid,d));return x},p=m.split('-').map(Number);
  const h=S.daily.filter(d=>d.uid===uid&&d.date.slice(0,7)===m).reduce((a,d)=>a+f(bonusOf(d.qty,d.date),d.date),0),e=S.exp.rows.filter(r=>r.uid===uid&&r.date.slice(0,7)===m&&r.st!=='tolak').reduce((a,r)=>a+f(expKind(r.k).rp*r.qty,r.date),0),b=f(bulanOf(uid,m).rp,m+'-'+new Date(p[0],p[1],0).getDate());
  return{h,e,b,tot:h+e+b,sp:[...sp].sort()};
}
const potKet=x=>x.sp.map(n=>`SP ${n} ${potPct(n)}%`).join(', ');
const potTx=(rp,uid,d)=>{const x=potCut(rp,uid,d);return rupiah(rp)+(x?` dipotong ${potPct(potSp(uid,d))}% karena SP ${potSp(uid,d)}, menjadi ${rupiah(rp-x)}`:'')};
function potNote(){const n=potSp(S.me,tdy());if(!n)return'';const r=S.iz.sp.filter(x=>x.uid===S.me&&x.k==='sp'+n&&!x.off&&x.until>=tdy()).sort((a,b)=>a.until<b.until?1:-1)[0];return `<div class="note"><b>SP ${n} berlaku sampai ${fdate(r.until)}.</b> Selama itu insentif target harian, bulanan, dan express ${n===3?'tidak diberikan':`dipotong ${potPct(n)}%`}.</div>`}
function potHtml(){const p=S.iz.cfg.pot;return p?`<section class="sec" id="potSec"><h2>Insentif saat surat peringatan berlaku</h2><p>Berlaku untuk insentif target harian, bulanan, dan express. Gaji pokok, tunjangan, dan upah lembur tidak dipotong.</p><div class="scroll"><table><thead><tr><th>Surat</th><th>Potongan</th><th>Contoh insentif ${rupiah(100000)}</th></tr></thead><tbody>${Object.keys(p).map(k=>`<tr><td><b>${SPS[k]}</b></td><td>${p[k]===100?'Insentif ditiadakan':p[k]+'%'}</td><td>${rupiah(100000-p[k]*1000)}</td></tr>`).join('')}</tbody></table></div><p class="small muted">Dihitung per hari selama masa berlaku SP. Insentif bulanan mengikuti SP yang berlaku di hari terakhir bulan itu. Teguran lisan tidak memotong insentif. Kalau SP dicabut, potongannya ikut hilang selama slip gajinya belum final.</p></section>`:''}
function monthSum(uid,m){const ds=S.daily.filter(d=>d.uid===uid&&d.date.slice(0,7)===m).sort((a,b)=>a.date<b.date?1:-1);const tot=ds.reduce((a,d)=>a+d.qty,0);return{ds,tot,days:ds.length,hit:ds.filter(d=>d.qty>=TARGET).length,extra:ds.reduce((a,d)=>a+Math.max(0,d.qty-TARGET),0),bonus:ds.reduce((a,d)=>a+bonusOf(d.qty,d.date),0),avg:ds.length?tot/ds.length:0}}
function monthLabel(m){const[y,mm]=m.split('-').map(Number);return BLNF[mm-1]+' '+y}
function monthOpts(){const set=new Set([tdy().slice(0,7),...S.daily.concat(S.exp.rows,S.abs.rows,S.lb.rows).map(d=>d.date.slice(0,7))]);return [...set].sort().reverse()}
function monthSel(){const m=curMonth();return `<label class="f" for="mSel">Bulan</label><select id="mSel" style="max-width:240px">${monthOpts().map(x=>`<option value="${x}" ${x===m?'selected':''}>${monthLabel(x)}</option>`).join('')}</select>`}
function vHome(){
  const t=dayOf(S.me,tdy());const q=t?t.qty:0;const L=levelOf(S.me);
  return izNote()+fixNote()+`<h2>Halo, ${esc(nm(S.me))}</h2>`+absCard()+jdCard()+lbCard()+ordBoard()+`<section class="sec"><p class="muted">Pilih menu.</p><div class="menu2"><button class="pri" data-act="go" data-to="tes">Tes Level Karyawan<small>${esc(LVNAME[L])} · ${esc(posLabel(S.me))}</small></button><button class="acc" data-act="go" data-to="target">Target Harian Karyawan<small>Hari ini: ${t?q+' dari '+TARGET+' pcs':'belum diisi'}${bonusOf(q)?' · insentif '+rupiah(bonusOf(q)):''}</small></button><button data-act="go" data-to="express">Order Express<small>${(x=>x.q?`${x.q} pcs bulan ini · insentif ${rupiah(x.rp)}`:'Input order masuk dan pengerjaan')(expOf(S.me,tdy().slice(0,7)))}</small></button><button data-act="go" data-to="jadwal">Jadwal Shift<small>Besok: ${(v=>jdTx(v,1)+(jdJam(v)?', '+jdJam(v):''))(jdOf(S.me,addDays(tdy(),1)))}</small></button><button data-act="go" data-to="izin">Izin, Cuti & Peringatan<small>${(x=>`Sisa cuti: ${izSisa(x.q).toLowerCase()} · sakit ${x.sakit} hari tahun ini`)(izSum(S.me))}</small></button><button data-act="go" data-to="lembur">Lembur<small>${(x=>x.hari?`${x.jam} jam bulan ini · upah ${rupiah(x.rp)}`:'Ajukan lembur dan lihat upahnya')(lbOf(S.me,tdy().slice(0,7)))}</small></button><button data-act="go" data-to="kasbon">Kasbon<small>${kbSmall()}</small></button><button data-act="go" data-to="pay">Gaji Saya<small>${mySlips().length?'Slip terakhir: '+monthLabel(mySlips()[0].month):'Belum ada slip'}</small></button><button data-act="go" data-to="info">Panduan Tunjangan<small>${(k=>GOLS[k.g]?`Lulus ${golLabel(GOLS[k.g])}, tunjangan naik ${rupiah(skillSum(skN(k.g+1))-skillSum(k))} per bulan`:'Lihat semua hitungan')(skillOf(S.me,tdy().slice(0,7)))}</small></button><button data-act="go" data-to="video">Video Tutorial<small>Cara unyellowing sol sepatu, 1 menit 45 detik</small></button></div></section>`;
}
const fixDays=()=>S.daily.filter(d=>d.uid===S.me&&d.st==='perbaiki').sort((a,b)=>a.date<b.date?-1:1);
const fixNote=()=>fixDays().map(d=>`<div class="note"><b>Manajer minta perbaikan target ${fdate(d.date)}.</b> ${esc(d.mnote)}<div style="margin-top:10px"><button class="acc" data-act="fixday" data-p="${d.date}">Perbaiki</button></div></div>`).join('');
// ---- jenis pekerjaan sesuai golongan ----
const kjOf=k=>S.kerja.list.find(x=>x.k===k),kjN=k=>(kjOf(k)||{n:k}).n,kjG=()=>skillOf(S.me,tdy().slice(0,7)).g;
const kjNeed=k=>{const x=kjOf(k);return !!x&&kjG()<=x.g};
function kjOpt(v){
  const g=kjG(),l=S.kerja.list.filter(x=>!x.info),o=a=>a.map(x=>`<option value="${x.k}" ${x.k===v?'selected':''}>${esc(x.n)}</option>`).join(''),a=l.filter(x=>g>x.g),b=l.filter(x=>g<=x.g);
  return `<option value="">Pilih jenis pekerjaan</option>${a.length?`<optgroup label="Boleh kamu kerjakan">${o(a)}</optgroup>`:''}${b.length?`<optgroup label="Harus didampingi">${o(b)}</optgroup>`:''}`;
}
const kjPend=(k,v)=>`<option value="">Pilih pendamping</option>`+S.kerja.pend.filter(p=>p.g>kjOf(k).g).map(p=>`<option value="${esc(p.id)}" ${p.id===v?'selected':''}>${esc(p.n)}</option>`).join('');
const kjWhy=k=>`Belum lulus ${golLabel(GOLS[kjOf(k).g])}, jadi harus didampingi.`;
const isiOf=d=>{try{return JSON.parse(d.isi||'[]')}catch(e){return[]}};
const isiTx=d=>isiOf(d).map(x=>`${kjN(x.j)} ${x.q} pcs${x.n?` (didampingi ${x.n})`:''}`).join(', ');
const djSum=()=>S.dj.rows.reduce((a,r)=>a+(parseInt(r.q,10)||0),0);
function djInit(day,cur){if(S.dj&&S.dj.date===day)return;const a=cur?isiOf(cur).map(x=>({j:x.j,q:x.q,p:x.p||''})):[];S.dj={date:day,rows:a.length?a:[{j:'',q:cur&&cur.qty||'',p:''}]}}
const djRows=()=>S.dj.rows.map((r,i)=>`<div class="djr"><div class="djx"><select data-dj="j" data-i="${i}" aria-label="Jenis pekerjaan ${i+1}">${kjOpt(r.j)}</select><input data-dj="q" data-i="${i}" type="number" inputmode="numeric" min="1" max="500" value="${esc(String(r.q))}" placeholder="pcs" aria-label="Jumlah pcs ${i+1}"></div>${r.j&&kjNeed(r.j)?`<div class="djp"><span class="small">${kjWhy(r.j)}</span><select data-dj="p" data-i="${i}" aria-label="Pendamping ${i+1}">${kjPend(r.j,r.p)}</select></div>`:''}${S.dj.rows.length>1?`<button class="lnk" data-act="djdel" data-i="${i}">Hapus baris ini</button>`:''}</div>`).join('');
const djDraw=()=>{const x=$('#dRows');if(x){x.innerHTML=djRows();$('#dTot').textContent=djSum()+' pcs'}};
function djSet(t){
  const r=S.dj.rows[+t.dataset.i],f=t.dataset.dj;if(!r)return;r[f]=t.value;
  if(f==='j'){if(!r.j||!kjNeed(r.j)||!S.kerja.pend.some(p=>p.id===r.p&&p.g>kjOf(r.j).g))r.p='';djDraw();$(`[data-dj=j][data-i="${t.dataset.i}"]`)?.focus()}else $('#dTot').textContent=djSum()+' pcs';
}
// Baris kosong diabaikan; semua kosong = 0 pcs
function djBad(){const a=S.dj.rows.filter(r=>r.j||+r.q>0);for(const r of a){if(!r.j)return'Pilih jenis pekerjaan dulu.';if(!(+r.q>=1&&+r.q%1===0))return'Isi jumlah untuk '+kjN(r.j)+'.';if(kjNeed(r.j)&&!r.p)return'Pilih pendamping untuk '+kjN(r.j)+'.'}return djSum()>500?'Jumlah harus angka 0 sampai 500.':''}
function kerjaHtml(uid){
  const g=uid?skillOf(uid,tdy().slice(0,7)).g:0,ids=uid?[]:staffIds();
  return `<section class="sec" id="kerjaSec"><h2>Pekerjaan yang boleh dikerjakan</h2><p>Setiap karyawan mengerjakan barang sesuai golongan yang sudah lulus. Pekerjaan di atas golongannya hanya boleh kalau didampingi Manajer atau karyawan yang sudah lulus golongan itu.</p><div class="scroll"><table class="stack"><thead><tr><th>Lulus golongan</th><th>Pekerjaan</th><th>${uid?'Untukmu':'Karyawan yang sudah lulus'}</th></tr></thead><tbody>${[...new Set(S.kerja.list.map(x=>x.g))].map(i=>`<tr><td><b>${golLabel(GOLS[i])}</b></td><td>${S.kerja.list.filter(x=>x.g===i).map(x=>esc(x.n)).join('<br>')}</td><td>${uid?g>i?'<span class="chip c-ok">Boleh</span>':'<span class="chip c-wait">Harus didampingi</span>':ids.filter(u=>skillOf(u,tdy().slice(0,7)).g>i).map(u=>esc(nm(u))).join(', ')||'<span class="muted">Belum ada</span>'}</td></tr>`).join('')}</tbody></table></div><p class="small muted">Golongan lain berisi administrasi, QC, dan memimpin, jadi tidak menambah jenis barang.${uid?'':' Karyawan lama yang sudah bisa? Buka Detail karyawan, lalu isi hasil tesnya dengan tombol Nilai.'}</p></section>`;
}

function vTarget(){
  const t=tdy(),y=ymd(new Date(parseYmd(t).getTime()-864e5));
  const fx=fixDays(),day=S.tday===y||fx.some(d=>d.date===S.tday)?S.tday:t;const cur=dayOf(S.me,day);const q=cur?cur.qty:0;
  const m=curMonth();const s=monthSum(S.me,m);
  const done=cur&&cur.st==='acc',dis=done?'disabled':'',wa=S.abs.cfg.wajib&&!cur&&!absOn(S.me,day)&&!S.lb.rows.some(r=>r.uid===S.me&&r.date===day&&r.st==='acc');djInit(day,cur);
  let h=fixNote()+`<section class="hero"><div class="lvcard"><div class="lvbig">${q}<small>dari target ${TARGET} pcs · ${day===t?'hari ini, ':day===y?'kemarin, ':''}${fdate(day)}</small></div><div class="small" style="opacity:.85">${q>=TARGET?(q>TARGET?`Lebih ${q-TARGET} pcs dari target. Insentif ${potTx(bonusOf(q,day),S.me,day)}.`:'Target tercapai.'):`Kurang ${TARGET-q} pcs lagi untuk mencapai target.`}</div><div class="small" style="opacity:.7">Insentif ${rupiah(bonusRp(day))} untuk setiap pcs di atas ${TARGET} pcs per hari.</div></div>`;
  h+=`<div class="panel"><h2>Isi jumlah cucian</h2><label class="f" for="dDay">Tanggal</label><select id="dDay"><option value="${t}" ${day===t?'selected':''}>Hari ini, ${fdate(t)}</option><option value="${y}" ${day===y?'selected':''}>Kemarin, ${fdate(y)}</option>${fx.filter(d=>d.date<y).map(d=>`<option value="${d.date}" ${day===d.date?'selected':''}>Perbaiki, ${fdate(d.date)}</option>`).join('')}</select>${cur?`<p style="margin-bottom:0">${chkChip(cur)}${cur.st==='perbaiki'?` <span class="small">${esc(cur.mnote)}</span>`:''}</p>`:''}${wa?`<div class="note" style="margin:14px 0 0" id="wajibAbs"><b>${day===t?'Kamu belum absen masuk.':'Tidak ada absen masuk di tanggal ini.'}</b> ${day===t?'Target harian baru bisa diisi setelah absen masuk.':'Target harian tanggal ini tidak bisa diisi.'}${day===t?'<div style="margin-top:10px"><button class="acc" data-act="absen" data-k="masuk">Absen masuk</button></div>':''}</div>`:`<p class="small" style="margin:14px 0 0"><b>Pekerjaan yang selesai</b></p>${done?`<p>${esc(cur.isi?isiTx(cur):cur.qty+' pcs')||'0 pcs'}</p>`:`<div id="dRows">${djRows()}</div><div class="djt"><button data-act="djadd">Tambah jenis</button><div>Total <b id="dTot">${djSum()} pcs</b></div></div><p class="small muted">Satu barang dihitung sekali. Kalau satu barang dicuci dan juga di-treatment, pilih treatment-nya.</p>`}<label class="f" for="dNote">Catatan (opsional)</label><input id="dNote" maxlength="300" value="${esc(cur?cur.note:'')}" placeholder="Misalnya: 2 sepatu dicuci ulang" ${dis}><div class="subbar"><button class="acc" data-act="savedaily" ${dis}>Simpan</button></div>${cur?`<p class="small muted">Terakhir disimpan ${esc(cur.at)}. ${done?'Sudah di-ACC Manajer, tidak bisa diubah lagi.':'Boleh diubah sampai di-ACC Manajer.'}</p>`:''}`}</div></section>`;
  h+=`<p><button data-act="go" data-to="express">Input order express</button></p>`+perfMine()+monthBlock(S.me,m,true);
  return h;
}
function monthBlock(uid,m,sel){
  const s=monthSum(uid,m),bl=bulanOf(uid,m);
  let h=`<section class="sec"><h2>Rekap ${monthLabel(m)}</h2>${sel?`<div style="margin-bottom:14px">${monthSel()}</div>`:''}<div class="tiles">${[['Total cucian',s.tot+' pcs'],['Hari diisi',s.days],['Hari capai target',s.hit],['Rata-rata per hari',s.days?s.avg.toFixed(1)+' pcs':'–'],['Lebih dari target',s.extra+' pcs'],['Insentif harian',rupiah(s.bonus)],['Insentif bulanan',rupiah(bl.rp)],['Insentif express',rupiah(expOf(uid,m).rp)],...(x=>x.tot?[['Potongan karena '+potKet(x),'− '+rupiah(x.tot)]]:[])(potOf(uid,m))].map(x=>`<div class="tile"><b>${esc(x[1])}</b><span>${x[0]}</span></div>`).join('')}</div><p><b>${bl.rp?`Target bulanan terlewati. Insentif bulanan ${rupiah(BULANAN)} didapat.`:m<tdy().slice(0,7)?`Insentif bulanan tidak didapat. Total ${bl.n} pcs, target ${bl.tgt} pcs.`:`${bl.tgt+1-bl.n} pcs lagi untuk mendapat insentif bulanan ${rupiah(BULANAN)}.`}</b> <span class="small muted">Total sebulan harus di atas ${bl.tgt} pcs.</span></p>`;
  h+=s.ds.length?`<div class="scroll"><table class="stack"><thead><tr><th>Tanggal</th><th>Jumlah</th><th>Target</th><th>Lebih</th><th>Insentif</th><th>ACC Manajer</th><th>Pekerjaan dan catatan</th></tr></thead><tbody>${s.ds.map(d=>`<tr><td>${fdate(d.date)}</td><td><b>${d.qty} pcs</b></td><td>${d.qty>=TARGET?'<span class="chip c-ok">Tercapai</span>':`<span class="chip c-bad">Kurang ${TARGET-d.qty}</span>`}</td><td>${Math.max(0,d.qty-TARGET)} pcs</td><td>${rupiah(bonusOf(d.qty,d.date))}</td><td>${chkChip(d)}</td><td class="small">${esc([isiTx(d),d.note].filter(Boolean).join('. '))}</td></tr>`).join('')}</tbody></table></div><p class="small muted">Insentif dihitung per hari: (jumlah − ${TARGET}) × ${rupiah(m<BONUS_MULAI.slice(0,7)?BONUS_LAMA:BONUS)}, lalu dijumlahkan sebulan.${bonusNote(m)} Hari di bawah target tidak mengurangi insentif hari lain.</p>`:'<div class="empty">Belum ada data bulan ini.</div>';
  return h+'</section>';
}
function vTargetMgr(){
  const m=curMonth();const ids=staffIds();const t=tdy();
  const rows=ids.map(id=>({id,s:monthSum(id,m),td:dayOf(id,t)})).sort((a,b)=>b.s.tot-a.s.tot);
  const all=rows.reduce((a,r)=>({tot:a.tot+r.s.tot,bonus:a.bonus+r.s.bonus+bulanOf(r.id,m).rp+expOf(r.id,m).rp-potOf(r.id,m).tot}),{tot:0,bonus:0});
  let h=`<section class="sec"><h2>Insentif karyawan · ${monthLabel(m)}</h2><div class="tiles">${[['Total cucian semua karyawan',all.tot+' pcs'],['Total insentif',rupiah(all.bonus)],['Sudah isi hari ini',rows.filter(r=>r.td).length+' dari '+rows.length]].map(x=>`<div class="tile"><b>${esc(x[1])}</b><span>${x[0]}</span></div>`).join('')}</div><p class="small muted">Target ${TARGET} pcs per hari. Insentif ${rupiah(m<BONUS_MULAI.slice(0,7)?BONUS_LAMA:BONUS)} untuk setiap pcs di atas target, dihitung per hari.${bonusNote(m)} Insentif bulanan ${rupiah(BULANAN)} kalau total sebulan di atas ${bulanTgt(m)} pcs. Insentif express dihitung per pcs.</p>`;
  if(!rows.length)return h+'<div class="empty">Belum ada karyawan.</div></section>';
  h+=`<div class="scroll"><table class="stack"><thead><tr><th>Nama</th><th>Hari ini</th><th>Total bulan ini</th><th>Hari diisi</th><th>Capai target</th><th>Insentif</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(nm(r.id))}</b></td><td>${r.td?r.td.qty+' pcs':'<span class="muted">belum diisi</span>'}</td><td>${r.s.tot} pcs</td><td>${r.s.days}</td><td>${r.s.hit} hari</td><td><b>${rupiah(r.s.bonus+bulanOf(r.id,m).rp+expOf(r.id,m).rp-potOf(r.id,m).tot)}</b>${(x=>x.tot?`<div class="small muted">sudah dipotong ${rupiah(x.tot)}, ${potKet(x)}</div>`:'')(potOf(r.id,m))}${(a=>a.length?`<div class="small muted">termasuk ${a.join(' dan ')}</div>`:'')([bulanOf(r.id,m).rp&&'bulanan',expOf(r.id,m).rp&&'express'].filter(Boolean))}</td><td><button data-act="tdetail" data-uid="${esc(r.id)}" aria-expanded="${S.topen===r.id}">${S.topen===r.id?'Tutup':'Rincian'}</button></td></tr>`).join('')}</tbody></table></div></section>`;
  if(S.topen&&ids.includes(S.topen))h+=`<h2 style="margin-bottom:0">${esc(nm(S.topen))}</h2>`+monthBlock(S.topen,m,false);
  return h;
}

function vEmp(){
  const uid=S.me;const L=levelOf(uid);const el=eligible(uid);const mine=S.req.filter(r=>r.uid===uid).sort((a,b)=>b.created-a.created);
  let h=`<section class="hero"><div class="lvcard"><div class="lvbig">${esc(LVNAME[L])}<small>${L<3?`${esc(posLabel(uid))}. Menuju Level ${L+1}: ${progress(uid,L+1).done} dari ${progress(uid,L+1).total} ceklis lulus`:'Level tertinggi sudah tercapai'}</small></div>${stepsHtml(uid)}</div>`;
  h+=`<div class="panel"><h2>Ajukan tes</h2>`;
  if(!S.canWrite)h+=`<p class="muted">Akunmu belum bisa mengajukan tes. Hubungi Manajer.</p>`;
  else if(L>=3)h+=`<p class="muted">Semua level sudah lulus. Tidak ada tes yang perlu diajukan.</p>`;
  else if(golOpen(uid)&&curGol(uid)===GOLS[0])h+=golOpen(uid)===NOSTART?`<p><b>Masa kerjamu belum diisi Manajer.</b></p><p class="muted small">Minta Manajer mengisi tanggal mulai kerjamu. Gol 1 A bisa diajukan setelah bekerja minimal ${S.perf.cfg.masa} bulan.</p>`:`<p><b>Gol 1 A bisa diajukan mulai ${fdate(golOpen(uid))}.</b></p><p class="muted small">Syaratnya sudah bekerja minimal ${S.perf.cfg.masa} bulan. Masa kerjamu sekarang ${masa(uid)}, ${sejak(uid)}.</p>`;
  else if(golOpen(uid))h+=`<p><b>${esc(golLabel(curGol(uid)))} bisa diajukan mulai ${fdate(golOpen(uid))}.</b></p><p class="muted small">Ada jeda ${GAP} hari setelah golongan sebelumnya lulus. Pakai waktu ini untuk membiasakan kemampuan yang baru lulus dan berlatih untuk golongan berikutnya.</p>`;
  else if(!el.length)h+=`<p class="muted">Belum ada ceklis yang bisa diajukan sekarang. Ceklis ${esc(curGol(uid)?golLabel(curGol(uid)):'')} yang sedang menunggu tes atau masih dalam jeda tes ulang ${RETEST} hari tidak bisa dipilih. Golongan berikutnya terbuka setelah semua ceklis golongan ini lulus.</p>`;
  else{
    h+=`<p class="muted small">Kamu sedang di ${esc(golLabel(curGol(uid)))}. Golongan berikutnya bisa diajukan ${GAP} hari setelah semua ceklis golongan ini lulus. Standar lulusnya tertulis di bawah setiap ceklis.</p>`;
    let cat='';for(const i of el){if(i.cat!==cat){cat=i.cat;h+=`<div class="grp">${esc(cat)}</div>`}h+=`<label class="pick"><input type="checkbox" value="${i.id}"><div><div>${esc(i.t)}</div><div class="std">Dites: ${esc(i.test)}. Lulus jika: ${esc(i.std)}.</div></div></label>`}
    h+=`<div class="row" style="margin-top:14px"><div><label class="f" for="pref">Tanggal yang kamu inginkan</label><input type="date" id="pref" min="${addDays(today(),1)}" value="${addDays(today(),1)}"></div></div><div style="margin-top:12px"><label class="f" for="rnote">Catatan untuk Manajer (opsional)</label><textarea id="rnote" placeholder="Misalnya: bisa tes pagi, sebelum toko ramai"></textarea></div><div class="subbar"><button class="acc" id="submit" disabled>Kirim pengajuan</button></div>`;
  }
  h+=`</div></section>`;
  h+=`<section class="sec"><h2>Pengajuan saya</h2>`+(mine.length?`<div class="cards">${mine.map(r=>reqCard(r,false)).join('')}</div>`:`<div class="empty">Belum ada pengajuan.</div>`)+`</section>`;
  h+=`<section class="sec"><h2>Ceklis saya</h2>${checkTable(uid,false)}</section>`;
  return h;
}

const STLBL={diajukan:['wait','Menunggu jadwal'],dijadwalkan:['acc','Dijadwalkan'],selesai:['ok','Selesai'],dibatalkan:['none','Dibatalkan']};
function reqCard(r,mgr){
  const st=STLBL[r.status]||['none',r.status];
  const its=(r.items||[]).filter(id=>BY[id]);
  let res='';
  if(r.status==='selesai'){res='<ul>'+its.map(id=>{const x=S.res.find(z=>z.req===r.id&&z.item===id);return `<li>${esc(BY[id].t)} — ${x?`<span class="chip ${x.score>=3?'c-ok':'c-bad'}">${x.score>=3?'Lulus':'Belum'} · skor ${x.score}</span>${x.note?' <span class="muted small">'+esc(x.note)+'</span>':''}`:'<span class="muted">tidak dinilai</span>'}</li>`}).join('')+'</ul>'}
  else res='<ul>'+its.map(id=>`<li>${esc(BY[id].t)}</li>`).join('')+'</ul>';
  let h=`<div class="card" data-req="${esc(r.id)}"><div class="hd"><h3>${mgr?esc(nm(r.uid))+' · ':''}${esc(LVNAME[r.level]||'')} · ${its.length} ceklis</h3><span class="chip c-${st[0]}">${esc(st[1])}</span></div>`;
  h+=`<div class="small muted">Diajukan ${fdate(ymd(new Date(r.created||0)))} · minta tanggal ${fdate(r.pref)}${r.sched?` · <b style="color:var(--ink)">jadwal tes ${fdate(r.sched)}</b>`:''}</div>`;
  if(r.note)h+=`<div class="small">Catatan: ${esc(r.note)}</div>`;
  h+=res;
  const open=r.status==='diajukan'||r.status==='dijadwalkan';
  if(mgr&&open)h+=`<div class="acts"><div class="dt"><label class="f" for="sc-${esc(r.id)}-d">Jadwal tes</label>${dtBox('sc-'+r.id,r.sched||(r.pref?r.pref+'T09:00':''),0,30)}</div><button data-act="sched" data-id="${esc(r.id)}">Simpan jadwal</button><button class="pri" data-act="grade" data-id="${esc(r.id)}">Nilai sekarang</button><button data-act="cancel" data-id="${esc(r.id)}">Tolak</button></div>`;
  if(!mgr&&r.status==='diajukan'&&S.canWrite)h+=`<div><button data-act="cancel" data-id="${esc(r.id)}">Batalkan pengajuan</button></div>`;
  return h+'</div>';
}

function checkTable(uid,mgr){
  const L=levelOf(uid);let h='';
  for(const lv of [1,2,3]){
    const p=progress(uid,lv);const key=uid+':'+lv;const op=key in S.open?S.open[key]:(lv===Math.min(L+1,3));
    h+=`<details class="lv" data-key="${esc(key)}" ${op?'open':''}><summary><span>Level ${lv}</span><span class="chip ${p.done===p.total?'c-ok':'c-none'}">${p.done}/${p.total} lulus</span></summary><ul class="cl">`;
    let cat='';
    for(const i of ITEMS.filter(x=>x.lv===lv)){const s=status(uid,i.id);
      h+=`<li><div>${i.cat!==cat?`<span class="cat">${esc(i.cat)}</span>`:''}${esc(i.t)}</div>${mgr&&!i.auto?`<button data-act="gradeone" data-uid="${esc(uid)}" data-item="${i.id}">Nilai</button>`:''}<div class="st"><span class="chip c-${s.k}">${esc(s.txt)}</span>${s.sub?`<span>${esc(s.sub)}</span>`:''}</div></li>`;cat=i.cat}
    h+='</ul></details>';
  }
  return h;
}

function vReqs(){
  const open=S.req.filter(r=>r.status==='diajukan'||r.status==='dijadwalkan').sort((a,b)=>String(a.sched||a.pref+'T99').localeCompare(String(b.sched||b.pref+'T99')));
  const done=S.req.filter(r=>r.status==='selesai'||r.status==='dibatalkan').sort((a,b)=>(b.done||b.created)-(a.done||a.created)).slice(0,15);
  let h=`<section class="hero"><div class="lvcard"><div class="lvbig">${open.length}<small>pengajuan tes menunggu jadwal atau penilaian</small></div><div class="steps">${[['Menunggu jadwal',open.filter(r=>r.status==='diajukan').length],['Dijadwalkan',open.filter(r=>r.status==='dijadwalkan').length],['Selesai 30 hari',S.req.filter(r=>r.status==='selesai'&&r.done>Date.now()-30*864e5).length]].map(x=>`<div class="step"><b>${x[1]}</b>${x[0]}</div>`).join('')}</div></div>`;
  h+=`<div class="panel"><h2>Cara menilai</h2><ol class="small" style="margin:0;padding-left:20px"><li>Atur jadwal, lalu amati karyawan bekerja sendiri dari awal sampai akhir.</li><li>Tanyakan 1–2 pertanyaan "kenapa" dan periksa hasil di cahaya terang.</li><li>Klik <b>Nilai sekarang</b>, beri skor 1–4. Skor 3–4 lulus.</li><li>Pelanggaran fatal (sikat kawat ke upper, jemur matahari langsung, barang tertukar atau rusak, nota tanpa foto, melewati langkah SOP) otomatis skor 1.</li><li>Yang belum lulus bisa tes ulang setelah ${RETEST} hari.</li></ol></div></section>`;
  h+=`<section class="sec"><h2>Perlu ditindaklanjuti</h2>`+(open.length?`<div class="cards">${open.map(r=>reqCard(r,true)).join('')}</div>`:`<div class="empty">Tidak ada pengajuan yang menunggu. Karyawan yang sudah membuka aplikasi akan muncul di tab Karyawan.</div>`)+`</section>`;
  if(done.length)h+=`<section class="sec"><h2>Riwayat terakhir</h2><div class="cards">${done.map(r=>reqCard(r,true)).join('')}</div></section>`;
  return h;
}

// ---- hapus data (Manajer dan Owner) ----
const HPK={harian:'Target harian',express:'Pengerjaan express',order:'Order express masuk',absen:'Absensi',lembur:'Lembur',izin:'Izin, cuti, sakit',sp:'Teguran dan SP',minta:'Permintaan ubah jadwal',jadwal:'Jadwal shift seminggu',tes:'Hasil tes',ajuan:'Pengajuan tes',review:'Review performa',laporan:'Laporan ke Owner',gaji:'Slip gaji',kasbon:'Kasbon'};
const HPT={req:'ajuan',dash:'order',target:'harian',jadwal:'jadwal',lembur:'lembur',izin:'izin',pay:'gaji',staff:'harian',kasbon:'kasbon'};
const HPI={order:'Pengerjaan karyawan di nota itu ikut terhapus, jadi insentif expressnya juga hilang.',izin:'Jadwal yang sudah berubah karena hari pengganti tidak kembali sendiri.',minta:'Jadwal yang sudah berubah tidak kembali sendiri.',sp:'Potongan insentif karena SP yang dihapus ikut hilang, selama slip gajinya belum final.',gaji:'Karyawan tidak bisa lagi melihat slip yang dihapus.',harian:'Insentif hari itu ikut hilang.',tes:'Level, tunjangan, dan pekerjaan yang boleh dikerjakan ikut berubah.',lembur:'Upah lemburnya ikut hilang.',kasbon:'Sisa kasbon yang dihapus tidak dipotong lagi dari gaji.'};
const hpLink=()=>HPT[S.tab]?`<p class="small muted" style="margin-top:24px">Ada data yang salah? <button class="lnk" data-act="hp" data-k="${S.tab==='izin'&&S.izt==='p'?'sp':HPT[S.tab]}">Hapus data</button></p>`:'';
function hpBuka(k){S.hp={k,m:tdy().slice(0,7),u:'',rows:null,ars:null,sel:new Set(),from:S.tab==='hapus'?S.hp.from:S.tab};S.tab='hapus';hpLoad()}
async function hpLoad(){
  const h=S.hp;h.rows=null;h.err='';h.sel.clear();render();
  try{const r=await call('api_hapusList',S.auth,{k:h.k,m:h.m});const a=await call('api_arsip',S.auth);if(S.hp!==h)return;h.rows=r;h.ars=a}catch(e){h.err=msg(e);h.rows=[]}
  render();
}
const hpAda=()=>S.hp.rows.filter(r=>!S.hp.u||r.uid===S.hp.u);
const hpBtn=()=>S.hp.sel.size?`Hapus ${S.hp.sel.size} data yang dipilih`:'Pilih data dulu';
function vHapus(){
  const h=S.hp,ms=[];for(let d=tdy().slice(0,7)+'-01',i=0;i<13;i++){ms.push(d.slice(0,7));d=addDays(d,-1).slice(0,7)+'-01'}
  const nx=addDays(tdy().slice(0,7)+'-28',7).slice(0,7),l=h.rows?hpAda():[],us=[...new Map((h.rows||[]).filter(r=>r.uid).map(r=>[r.uid,r.n]))];
  let o=`<p><button class="lnk" data-act="go" data-to="${esc(h.from||'staff')}">← Kembali</button></p><section class="sec"><h2>Hapus data</h2><p class="muted">Pilih jenis datanya, centang yang salah, lalu hapus. Data yang dihapus masih bisa dikembalikan dari daftar di bawah.</p><div class="row"><div><label class="f" for="hpK">Jenis data</label><select id="hpK" data-hp="k">${Object.keys(HPK).filter(k=>k!=='kasbon'||S.own).map(k=>`<option value="${k}" ${k===h.k?'selected':''}>${HPK[k]}</option>`).join('')}</select></div><div><label class="f" for="hpM">Bulan</label><select id="hpM" data-hp="m"><option value="">Semua bulan</option>${[nx,...ms].map(m=>`<option value="${m}" ${m===h.m?'selected':''}>${monthLabel(m)}</option>`).join('')}</select></div><div><label class="f" for="hpU">Karyawan</label><select id="hpU" data-hp="u"><option value="">Semua</option>${us.map(([u,n])=>`<option value="${esc(u)}" ${u===h.u?'selected':''}>${esc(n)}</option>`).join('')}</select></div></div>`;
  if(!h.rows)return o+'<p class="muted">Memuat data…</p></section>';
  if(h.err)return o+`<div class="note">${esc(h.err)}</div></section>`;
  o+=l.length?`<label class="chk" style="margin:18px 0 6px"><input type="checkbox" data-hpall ${l.every(r=>h.sel.has(r.id))?'checked':''}> Pilih semua (${l.length})</label><div class="hpl">${l.map(r=>`<label class="chk"><input type="checkbox" data-hpc="${esc(r.id)}" ${h.sel.has(r.id)?'checked':''}><span>${r.n?`<b>${esc(r.n)}</b> · `:''}${h.k==='gaji'?monthLabel(r.d.slice(0,7)):fdate(r.d)}<br><span class="small muted">${esc(r.t)}</span></span></label>`).join('')}</div>${h.rows.length===300?'<p class="small muted">Hanya 300 data terbaru yang tampil. Pilih bulan untuk melihat yang lain.</p>':''}${HPI[h.k]?`<p class="small">${HPI[h.k]}</p>`:''}<p><button class="pri" id="hpGo" data-act="hpdel" ${h.sel.size?'':'disabled'}>${hpBtn()}</button></p>`:'<div class="empty" style="margin-top:18px">Tidak ada data.</div>';
  o+='</section>';const a=h.ars||[];
  return o+`<section class="sec"><h2>Yang sudah dihapus</h2><p class="small muted">Paling banyak 100 data terakhir. Manajer dan Owner melihat daftar yang sama, kecuali slip gaji Manajer yang hanya terlihat Owner.</p>${a.length?`<div class="scroll"><table class="stack"><thead><tr><th>Data</th><th>Keterangan</th><th>Dihapus</th><th></th></tr></thead><tbody>${a.map(r=>`<tr><td><b>${esc(r.k)}</b><div class="small muted">${r.n?esc(r.n)+', ':''}${fdate(r.d)}</div></td><td class="small">${esc(r.t)}</td><td class="small">${esc(r.by)}, ${fdate(r.at.slice(0,10))} ${jam(r.at)}</td><td>${r.back?`<span class="chip c-ok">Dikembalikan</span><div class="small muted">${esc(r.back.split(', ')[1]||'')}</div>`:`<button data-act="hpback" data-id="${esc(r.id)}">Kembalikan</button>`}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Belum ada data yang dihapus.</div>'}</section>`;
}

function vStaff(){
  const ids=staffIds();
  const rows=ids.map(id=>{const L=levelOf(id);const nx=Math.min(L+1,3);const p=progress(id,nx);const last=S.res.filter(r=>r.uid===id).sort((a,b)=>b.ts-a.ts)[0];return{id,L,nx,p,open:openReqs(id).length,last}}).sort((a,b)=>b.L-a.L||nm(a.id).localeCompare(nm(b.id)));
  const cnt=[0,1,2,3].map(l=>rows.filter(r=>r.L===l).length);
  let h=`<section class="hero"><div class="lvcard"><div class="lvbig">${rows.length}<small>karyawan tercatat</small></div><div class="steps">${[1,2,3].map(l=>`<div class="step ${cnt[l]?'done':''}"><b>${cnt[l]}</b>Level ${l}</div>`).join('')}</div>${cnt[0]?`<div class="small" style="opacity:.8">${cnt[0]} karyawan belum lulus Level 1</div>`:''}</div>`;
  if(S.own)h+=`<div class="panel"><h2>Mode Owner</h2><p class="small muted">Owner bisa melihat semua data, menghapus atau mereset data, dan mengembalikan data yang terhapus. Penilaian dan pengaturan akun dilakukan oleh Manajer.</p></div></section>`;else h+=`<div class="panel"><h2>Tambah karyawan</h2><p class="small muted">Karyawan masuk dengan memilih namanya lalu mengetik PIN ini.</p><div class="acts" style="grid-template-columns:minmax(0,1fr)"><div class="dt"><label class="f" for="nName">Nama</label><input id="nName" maxlength="60" autocomplete="off"></div><div class="dt"><label class="f" for="nPin">PIN (4–8 angka)</label><input id="nPin" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off"></div><div class="dt"><label class="f" for="nStart">Tanggal mulai kerja (boleh tanggal yang akan datang)</label><input id="nStart" type="date" max="${addDays(tdy(),90)}"></div><div class="dt"><label class="f" for="nRole">Peran</label><select id="nRole"><option>Karyawan</option><option>Manajer</option><option>Owner</option></select></div><button class="pri" data-act="addstaff">Tambah</button></div></div></section>`;
  if(!rows.length)return h+`<div class="empty">Belum ada karyawan. Tambahkan lewat formulir di atas.</div>`;
  const ns=rows.filter(r=>!startOf(r.id));if(ns.length)h+=`<div class="note"><b>${ns.length} karyawan belum diisi masa kerjanya:</b> ${esc(ns.map(r=>nm(r.id)).join(', '))}. ${S.mgr?'Klik <b>Isi masa kerja</b> di tabel. ':''}Sebelum diisi, karyawan belum bisa mengajukan Gol 1 A.</div>`;
  h+=`<section class="sec"><h2>Rekap level</h2><div class="scroll"><table class="stack"><thead><tr><th>Nama</th><th>Masa kerja</th><th>Level</th><th>Menuju level berikutnya</th><th>Pengajuan aktif</th><th>Tes terakhir</th><th></th></tr></thead><tbody>`;
  for(const r of rows){const pc=Math.round(r.p.done/r.p.total*100);h+=`<tr><td><b>${esc(nm(r.id))}</b></td><td>${startOf(r.id)?`${masa(r.id)}<div class="small muted">${sejak(r.id)}</div>`:S.mgr?`<button data-act="detail" data-uid="${esc(r.id)}">Isi masa kerja</button>`:'<span class="chip c-wait">Belum diisi</span>'}</td><td><span class="chip ${r.L?'c-acc':'c-none'}">${esc(LVNAME[r.L])}</span>${curGol(r.id)?`<div class="small muted">${esc(golLabel(curGol(r.id)))}</div>`:''}</td><td>${r.L>=3?'Selesai':`Level ${r.nx}: ${r.p.done}/${r.p.total} <div style="height:6px;background:var(--soft);border-radius:3px;margin-top:4px;max-width:180px"><div style="height:100%;width:${pc}%;background:var(--ink);border-radius:3px"></div></div>`}</td><td>${r.open||''}</td><td class="small">${r.last?fdate(r.last.date):''}</td><td><button data-act="detail" data-uid="${esc(r.id)}">Detail</button></td></tr>`}
  h+=`</tbody></table></div></section>`;
  h+=`<section class="sec"><h2>Reset semua data tes</h2><div class="panel"><p class="small muted">Menghapus semua hasil tes dan pengajuan semua karyawan. Akun dan PIN tidak terhapus. Data lama disalin ke tab Arsip di Google Sheet. Ketik RESET lalu tekan tombolnya.</p><div class="acts" style="grid-template-columns:minmax(0,1fr)"><div class="dt"><label class="f" for="rAll">Konfirmasi</label><input id="rAll" autocomplete="off" placeholder="RESET"></div><button data-act="resetall">Reset semua data tes</button></div></div></section>`;
  return h;
}

function vDetail(uid){
  const L=levelOf(uid);
  let h=`<p><button class="lnk" data-act="back">← Semua karyawan</button></p>${S.mgr?`<section class="sec"><div class="panel"><h2>Masa kerja${startOf(uid)?': '+masa(uid):''}</h2><p class="small muted">Gol 1 A baru bisa diajukan setelah bekerja minimal ${S.perf.cfg.masa} bulan. Masa kerja bertambah otomatis dari tanggal ini. Karyawan baru boleh diisi sebelum hari pertamanya.</p><div class="acts"><div class="dt"><label class="f" for="sStart">Tanggal mulai kerja</label><input id="sStart" type="date" max="${addDays(tdy(),90)}" value="${esc(startOf(uid))}"></div><button class="pri" data-act="setstart" data-uid="${esc(uid)}">Simpan</button></div></div></section>`:startOf(uid)?`<p>Masa kerja: <b>${masa(uid)}</b>, ${sejak(uid)}</p>`:'<p>Masa kerja belum diisi Manajer.</p>'}<section class="hero"><div class="lvcard"><div class="lvbig">${esc(nm(uid))}<small>${esc(LVNAME[L])} · ${esc(posLabel(uid))}</small></div>${stepsHtml(uid)}</div><div class="panel"><h2>Riwayat tes</h2>`;
  const hist=S.res.filter(r=>r.uid===uid).sort((a,b)=>b.ts-a.ts).slice(0,12);
  h+=hist.length?`<ul class="small" style="margin:0;padding-left:20px">${hist.map(r=>`<li style="margin-bottom:6px">${fdate(r.date)} · ${esc(BY[r.item]?BY[r.item].t:r.item)} · <span class="chip ${r.score>=3?'c-ok':'c-bad'}">skor ${r.score}</span>${r.note?' · '+esc(r.note):''} <button class="lnk" data-act="delres" data-id="${esc(r.id)}" style="font-size:12px">Hapus</button></li>`).join('')}</ul>`:'<p class="muted">Belum pernah dites.</p>';
  if(S.mgr)h+=`<h3 style="margin-top:18px">Akun</h3><div class="acts" style="margin-top:8px"><div class="dt"><label class="f" for="rPin">PIN baru</label><input id="rPin" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off"></div><button data-act="setpin" data-uid="${esc(uid)}">Ganti PIN</button><button data-act="deact" data-uid="${esc(uid)}">Nonaktifkan</button></div>`;
  h+=`<h3 style="margin-top:18px">Hapus data</h3><p class="small muted">Data yang dihapus disalin dulu ke tab Arsip di Google Sheet, jadi masih bisa dilihat kalau terhapus tidak sengaja.</p><div class="acts" style="margin-top:8px"><button data-act="resetemp" data-uid="${esc(uid)}" data-lbl="Reset data tes">Reset data tes</button>${uid!==S.me?`<button data-act="delemp" data-uid="${esc(uid)}" data-lbl="Hapus karyawan">Hapus karyawan</button>`:''}</div>`;
  h+=`</div></section>`+empStats(uid)+`<section class="sec"><h2>Absensi ${monthLabel(tdy().slice(0,7))}</h2>${absMonth(uid,tdy().slice(0,7))}</section><section class="sec"><h2>Lembur ${monthLabel(tdy().slice(0,7))}</h2>${lbMonth(uid,tdy().slice(0,7))}</section>`+revList(uid)+`<section class="sec"><h2>Ceklis</h2>${S.mgr?'<p class="muted small">Tombol Nilai dipakai untuk menilai tanpa pengajuan, misalnya saat Manajer melihat langsung di toko.</p>':''}${checkTable(uid,S.mgr)}</section>`;
  return h;
}

function stats(uid){const rs=S.res.filter(r=>r.uid===uid);const n=rs.length;const pass=rs.filter(r=>r.score>=3).length;const avg=n?rs.reduce((a,r)=>a+r.score,0)/n:0;const r30=rs.filter(r=>r.ts>Date.now()-30*864e5);return{n,pass,rate:n?Math.round(pass/n*100):0,avg,fatal:rs.filter(r=>r.fatal).length,last:rs.slice().sort((a,b)=>b.ts-a.ts)[0],n30:r30.length}}
function empStats(uid){
  const s=stats(uid);const L=levelOf(uid);const st=S.staff.find(x=>x.id===uid);
  const tiles=[['Total tes',s.n],['Tingkat lulus',s.n?s.rate+'%':'–'],['Rata-rata skor',s.n?s.avg.toFixed(1):'–'],['Pelanggaran fatal',s.fatal],['Pengajuan aktif',openReqs(uid).length],['Tes 30 hari',s.n30]];
  let h=`<section class="sec"><h2>Dashboard ${esc(nm(uid))}</h2><div class="tiles">${tiles.map(t=>`<div class="tile"><b>${esc(t[1])}</b><span>${t[0]}</span></div>`).join('')}</div>`;
  h+='<div class="catgrid">'+[1,2,3].map(lv=>{const cats=[...new Set(ITEMS.filter(i=>i.lv===lv).map(i=>i.cat))];return `<div class="panel"><h3>Level ${lv}</h3>${cats.map(c=>{const its=ITEMS.filter(i=>i.lv===lv&&i.cat===c);const d=its.filter(i=>passed(uid,i.id)).length;return `<div class="cbar"><div class="cl1"><span>${esc(c)}</span><span>${d}/${its.length}</span></div><div class="bar2"><i style="width:${Math.round(d/its.length*100)}%"></i></div></div>`}).join('')}</div>`}).join('')+'</div>';
  const up=[1,2,3].filter(lv=>L>=lv).map(lv=>{const ds=ITEMS.filter(i=>i.lv===lv&&!i.auto).map(i=>(latest(uid,i.id)||{}).date).filter(Boolean).sort();return ds.length?'Lulus Level '+lv+' pada '+fdate(ds[ds.length-1]):''}).filter(Boolean);
  const info=[st&&st.joined?'Terdaftar '+fdate(String(st.joined).slice(0,10)):'',...up,s.last?'Tes terakhir '+fdate(s.last.date):''].filter(Boolean);
  return h+(info.length?`<p class="small muted">${esc(info.join('. '))}.</p>`:'')+'</section>';
}
function vDash(){
  const ids=staffIds();const all=S.res.filter(r=>ids.includes(r.uid));const r30=all.filter(r=>r.ts>Date.now()-30*864e5);
  const cnt=[0,1,2,3].map(l=>ids.filter(id=>levelOf(id)===l).length);
  const pend=S.req.filter(r=>ids.includes(r.uid)&&(r.status==='diajukan'||r.status==='dijadwalkan')).length;
  let h=ordBoard()+`<section class="hero"><div class="lvcard"><div class="lvbig">${ids.length}<small>karyawan aktif · ${cnt[0]} belum lulus Level 1</small></div><div class="steps">${[1,2,3].map(l=>`<div class="step ${cnt[l]?'done':''}"><b>${cnt[l]}</b>Level ${l}</div>`).join('')}</div></div>`;
  h+=`<div class="panel"><h2>30 hari terakhir</h2><div class="tiles">${[['Tes dinilai',r30.length],['Tingkat lulus',r30.length?Math.round(r30.filter(r=>r.score>=3).length/r30.length*100)+'%':'–'],['Pelanggaran fatal',r30.filter(r=>r.fatal).length],['Pengajuan menunggu',pend]].map(t=>`<div class="tile"><b>${t[1]}</b><span>${t[0]}</span></div>`).join('')}</div></div></section>`;
  h+=evBtn();
  if(!ids.length)return h+'<div class="empty">Belum ada karyawan.</div>';
  h+=absBoss();
  const rows=ids.map(id=>{const L=levelOf(id);const nx=Math.min(L+1,3);return{id,L,p:progress(id,nx),nx,s:stats(id)}}).sort((a,b)=>b.L-a.L||b.p.done/b.p.total-a.p.done/a.p.total);
  h+=`<section class="sec"><h2>Dashboard per karyawan</h2><div class="scroll"><table class="stack"><thead><tr><th>Nama</th><th>Level</th><th>Progres level berikutnya</th><th>Tingkat lulus</th><th>Rata-rata skor</th><th>Tes terakhir</th><th></th></tr></thead><tbody>`;
  for(const r of rows){const pc=Math.round(r.p.done/r.p.total*100);h+=`<tr><td><b>${esc(nm(r.id))}</b></td><td><span class="chip ${r.L?'c-acc':'c-none'}">${esc(LVNAME[r.L])}</span>${curGol(r.id)?`<div class="small muted">${esc(golLabel(curGol(r.id)))}</div>`:''}</td><td>${r.L>=3?'Selesai':`Level ${r.nx}: ${r.p.done}/${r.p.total}<div class="bar2" style="max-width:180px"><i style="width:${pc}%"></i></div>`}</td><td>${r.s.n?r.s.rate+'%':'–'}</td><td>${r.s.n?r.s.avg.toFixed(1):'–'}</td><td class="small">${r.s.last?fdate(r.s.last.date):''}</td><td><button data-act="detail" data-uid="${esc(r.id)}">Lihat</button></td></tr>`}
  return h+'</tbody></table></div></section>';
}

function vGuide(){
  const sc=[[4,'Mahir','Sesuai SOP, rapi, cepat, bisa menjelaskan alasannya','Lulus'],[3,'Bisa','Sesuai SOP tanpa bantuan, kekurangan kecil yang tidak memengaruhi hasil','Lulus'],[2,'Hampir','Perlu diingatkan sekali atau hasil perlu dirapikan','Belum lulus, tes ulang '+RETEST+' hari lagi'],[1,'Belum bisa','Perlu dibantu, melanggar SOP, atau hasil merusak barang','Belum lulus, latihan ulang dulu']];
  return `<section class="sec"><h2>Skala skor</h2><div class="scroll"><table class="stack"><thead><tr><th>Skor</th><th>Arti</th><th>Ciri</th><th>Keputusan</th></tr></thead><tbody>${sc.map(s=>`<tr><td><b>${s[0]}</b></td><td>${s[1]}</td><td>${s[2]}</td><td><span class="chip ${s[0]>=3?'c-ok':'c-bad'}">${s[3]}</span></td></tr>`).join('')}</tbody></table></div></section>
  <section class="sec"><h2>Aturan</h2><ul><li>Setiap level punya 3 golongan (A, B, C). Golongan berikutnya baru terbuka setelah semua ceklis golongan sebelumnya lulus, misalnya Gol 1 B terbuka setelah Gol 1 A selesai.</li><li>Gol 1 A baru bisa diajukan setelah karyawan bekerja minimal ${S.perf.cfg.masa} bulan. Tanggal mulai kerja diisi Manajer.</li><li>Pengajuan golongan berikutnya baru bisa dikirim ${GAP} hari setelah golongan sebelumnya lulus.</li><li>Naik level setelah semua golongan di level itu lulus. Level ditempuh berurutan.</li><li>Ceklis "Kerja tanpa diawasi" dan "QC akhir" diamati 3 hari kerja sebelum dinilai.</li><li>Murid yang dilatih karyawan Level 3 tetap dites oleh Manajer.</li><li>Pelanggaran berat dalam 30 hari setelah naik level: nilai ulang ceklis terkait dengan skor 1 lewat tombol Nilai di Detail karyawan.</li></ul></section><h2 style="font-size:28px;margin:8px 0 20px">Panduan tunjangan</h2>`+infoHtml('');
}

// ---- video tutorial: berkasnya di folder video/ ----
const VIDS=(MODE==='trial'?'../':'')+'video/';
const vVideo=()=>`${S.view==='mgr'?'':'<p><button class="lnk" data-act="go" data-to="home">← Menu</button></p>'}<h2>Video Tutorial</h2><div class="vidrow"><video id="vid" controls playsinline preload="none" poster="${VIDS}unyellowing.jpg?v=1" src="${VIDS}unyellowing.mp4?v=1" width="720" height="1280"></video><div><h3>Cara unyellowing sol sepatu</h3><p class="muted">1 menit 45 detik, sekitar 12 MB. Orang di video ini buatan AI. Semua boleh menonton untuk belajar, tetapi yang mengerjakan tetap sesuai golongannya.</p><ol><li>Pakai sarung tangan dan kacamata. Kerjakan di ruangan yang udaranya mengalir.</li><li>Periksa sol dan foto kondisi awalnya. Jangan kerjakan sol yang dicat atau lemnya terbuka.</li><li>Cuci sol sampai bersih, lalu keringkan.</li><li>Tutup bagian atas sepatu dengan selotip kertas.</li><li>Oles krim tipis dan merata, hanya di karet yang kuning.</li><li>Kalau krim kena bagian atas sepatu, langsung lap.</li><li>Bungkus sol dengan plastik, jangan ditarik kencang.</li><li>Jemur mulai 09.00 WIB, 1 jam untuk tiap sisi. Plastik dan selotip tetap terpasang. Jangan ditinggal.</li><li>Cek warnanya setiap 1 jam. Kalau masih kuning, bersihkan dulu, lalu ulangi di hari lain.</li><li>Bersihkan semua sisa krim, lepas selotip, lalu keringkan.</li><li>Cek hasilnya. Kalau belum merata, lapor ke Manajer.</li></ol><div class="note"><b>Krim kena mata:</b> bilas dengan air mengalir minimal 15 menit, lalu segera ke dokter. <b>Kena kulit:</b> bilas dengan banyak air.</div><div class="note"><b>Jemur matahari hanya untuk unyellowing.</b> Mengeringkan sepatu setelah dicuci tetap diangin-anginkan, tidak di matahari langsung.</div></div></div>`;
// ---- panduan tunjangan: semua angka diambil dari aturan yang dipakai hitungan gaji ----
const skN=g=>{const l=Math.floor(g/3);return{g,l,rg:SKILL_RP.gol,rl:SKILL_RP.level,j:JABATAN_RP[l]}};
function simOut(){
  const s=S.sim,sk=skillSum(skN(s.g)),ins=bonusOf(s.q)*s.h,hd=s.h>=30-HADIR.maks?HADIR.rp:0,bl=s.q*s.h>bulanTgt('2026-11')?BULANAN:0;
  return `<b style="font-size:28px">${rupiah(sk+ins+hd+bl)}</b><div class="small muted">per bulan, di luar gaji pokok, uang makan, dan lembur</div><p class="small" style="margin-bottom:0">Tunjangan level ${rupiah(sk)} + insentif harian ${rupiah(ins)} + insentif bulanan ${rupiah(bl)} + kehadiran ${rupiah(hd)}</p>`;
}
function infoHtml(uid){
  const now=uid?skillOf(uid,tdy().slice(0,7)).g:-1,nx=GOLS[now];
  if(!S.sim)S.sim={g:Math.max(3,Math.min(9,now+1)),q:12,h:26};
  let h='';
  if(uid)h+=`<section class="hero"><div class="lvcard"><div class="lvbig" style="font-size:clamp(40px,9vw,64px)">${rupiah(skillSum(skN(now)))}<small>tunjangan level yang kamu dapat setiap bulan sekarang</small></div>${nx?`<div>Lulus ${golLabel(nx)}, tunjanganmu naik ${rupiah(skillSum(skN(now+1))-skillSum(skN(now)))} setiap bulan.</div>`:'<div>Semua golongan sudah lulus. Tunjanganmu sudah yang tertinggi.</div>'}</div><div class="panel"><h2>Cara menambah penghasilan</h2><ol style="margin:0;padding-left:20px"><li>Lulus tes golongan dan naik level.</li><li>Cuci lebih dari ${TARGET} pcs per hari.</li><li>Lewati target bulanan, total di atas ${bulanTgt(tdy().slice(0,7))} pcs bulan ini.</li><li>Kerjakan order express sebelum target selesainya.</li><li>Masuk penuh, libur maksimal ${HADIR.maks} kali sebulan.</li></ol></div></section>`;
  h+=`<section class="sec"><h2>1. Tunjangan golongan, level, dan jabatan</h2><p>Setiap golongan yang lulus mendapat ${rupiah(SKILL_RP.gol)} per bulan. Setiap level yang lulus mendapat tambahan ${rupiah(SKILL_RP.level)} per bulan. Tunjangan jabatan ${rupiah(JABATAN_RP[2])} untuk Level 2 atau ${rupiah(JABATAN_RP[3])} untuk Level 3.</p><div class="scroll"><table class="stack"><thead><tr><th>Lulus sampai</th><th>Tambahan</th><th>Total per bulan</th>${uid?'<th>Posisimu</th>':''}</tr></thead><tbody>${GOLS.map((g,i)=>{const a=skN(i),b=skN(i+1),up=b.l>a.l;return `<tr><td><b>${esc(g.cat)}</b>${up?`<div class="small">Naik ke Level ${b.l}</div>`:''}</td><td>+ ${rupiah(skillSum(b)-skillSum(a))}${up?`<div class="small muted">golongan ${rupiah(b.rg)}, level ${rupiah(b.rl)}${b.j>a.j?`, jabatan ${rupiah(b.j-a.j)}`:''}</div>`:''}</td><td><b>${rupiah(skillSum(b))}</b></td>${uid?`<td>${i<now?'<span class="chip c-ok">Lulus</span>':i===now?'<span class="chip c-acc">Berikutnya</span>':''}</td>`:''}</tr>`}).join('')}</tbody></table></div><p class="small muted">Dibayar setiap bulan selama golongannya tetap lulus. Tunjangan jabatan dibayar satu, sesuai level tertinggi.</p></section>`;
  h+=`<section class="sec"><h2>2. Insentif target harian</h2><p>Setiap pcs di atas ${TARGET} pcs per hari mendapat ${rupiah(BONUS)}. Dihitung per hari, lalu dijumlahkan sebulan.</p><div class="scroll"><table><thead><tr><th>Cucian sehari</th><th>Insentif hari itu</th><th>Kalau 26 hari</th></tr></thead><tbody>${[TARGET,TARGET+2,TARGET+5].map(q=>`<tr><td>${q} pcs</td><td>${rupiah(bonusOf(q))}</td><td><b>${rupiah(bonusOf(q)*26)}</b></td></tr>`).join('')}</tbody></table></div></section>`;
  h+=`<section class="sec"><h2>3. Insentif bulanan</h2><p>${rupiah(BULANAN)} per bulan kalau total cucian sebulan melewati target bulanan. Target bulanan adalah kumpulan target harian: ${TARGET} pcs × hari kerja (hari sebulan dikurangi 4 hari libur). Artinya di atas ${bulanTgt('2026-12')} pcs di bulan 31 hari, atau di atas ${bulanTgt('2026-11')} pcs di bulan 30 hari.</p><p class="small muted">Dibayar di luar insentif target harian. Hari yang ramai bisa menutup hari yang sepi.</p></section>`;
  h+=`<section class="sec"><h2>4. Insentif order express</h2><p>Dihitung per pcs yang kamu kerjakan. Pilih notanya di menu Order Express, paling lambat sehari setelah dikerjakan. Kalau satu nota dikerjakan beberapa karyawan, masing-masing memilih nota itu dan mengisi jumlah yang dikerjakannya sendiri.</p><div class="scroll"><table><thead><tr><th>Jenis</th><th>Insentif per pcs</th></tr></thead><tbody>${S.exp.cfg.map(c=>`<tr><td>${c.n}</td><td><b>${rupiah(c.rp)}</b></td></tr>`).join('')}</tbody></table></div><p class="small muted">Nota yang ditolak Manajer tidak dihitung.</p></section>`;
  h+=`<section class="sec"><h2>5. Tunjangan kehadiran</h2><p>${rupiah(HADIR.rp)} per bulan kalau libur maksimal ${HADIR.maks} kali. Artinya masuk minimal ${31-HADIR.maks} hari di bulan 31 hari, atau ${30-HADIR.maks} hari di bulan 30 hari.</p></section>`;
  if(S.lb.cfg.jam)h+=`<section class="sec"><h2>6. Upah lembur</h2><p>${lbRule()} Ajukan dulu jam mulai, jam selesai, dan nota yang akan dikerjakan, lalu tunggu ACC Manajer. Tidak perlu absen lembur. Yang dihitung hanya waktu di luar jam shift.</p></section>`;
  h+=`<section class="sec"><h2>Coba hitung sendiri</h2><div class="panel"><div class="row"><div><label class="f" for="simG">Lulus sampai</label><select id="simG" data-sim="g"><option value="0">Belum ada</option>${GOLS.map((g,i)=>`<option value="${i+1}" ${S.sim.g===i+1?'selected':''}>${golLabel(g)}${i%3===2?' (Level '+g.lv+')':''}</option>`).join('')}</select></div><div><label class="f" for="simQ">Rata-rata cucian per hari (pcs)</label><input id="simQ" data-sim="q" type="number" inputmode="numeric" min="0" max="100" value="${S.sim.q}"></div><div><label class="f" for="simH">Hari masuk sebulan</label><input id="simH" data-sim="h" type="number" inputmode="numeric" min="0" max="31" value="${S.sim.h}"></div></div><div id="simOut" style="margin-top:18px">${simOut()}</div></div><p class="small muted">Perkiraan untuk bulan 30 hari, belum termasuk insentif express. Angka pastinya ada di slip gaji.</p></section>`;
  h+=potHtml()+kerjaHtml(uid);
  h+=`<section class="sec"><h2>Syarat naik golongan</h2><ul><li>Gol 1 A bisa diajukan setelah bekerja minimal ${S.perf.cfg.masa||2} bulan.</li><li>Semua ceklis golongan harus lulus, dengan skor 3 atau 4.</li><li>Golongan berikutnya bisa diajukan ${GAP} hari setelah golongan sebelumnya lulus.</li></ul></section>`;
  return h;
}
const vInfo=()=>`<p><button class="lnk" data-act="go" data-to="home">← Menu</button></p>`+infoHtml(S.me);

// ---- order express ----
const expKind=k=>S.exp.cfg.find(x=>x.k===k)||{n:k,rp:0};
const expRows=(uid,m)=>S.exp.rows.filter(r=>r.uid===uid&&r.date.slice(0,7)===m).sort((a,b)=>a.date<b.date?1:-1);
function expOf(uid,m){const a=expRows(uid,m).filter(r=>r.st!=='tolak'),d=S.exp.cfg.map(x=>({n:x.n,q:a.filter(r=>r.k===x.k).reduce((s,r)=>s+r.qty,0),rp:x.rp}));return{d,q:d.reduce((s,x)=>s+x.q,0),rp:d.reduce((s,x)=>s+x.q*x.rp,0),wait:a.filter(r=>!r.st).length}}
const expNote=x=>x.d.filter(i=>i.q).map(i=>`${i.q} pcs ${i.n} × ${rupiah(i.rp)}`).join(', ')||'Belum ada nota';
const expChip=r=>r.st==='acc'?'<span class="chip c-ok">Sudah dicek</span>':r.st==='tolak'?'<span class="chip c-bad">Ditolak</span>':'<span class="chip c-wait">Menunggu dicek</span>';
const expWait=()=>{const ids=staffIds();return S.exp.rows.filter(r=>!r.st&&ids.includes(r.uid)).sort((a,b)=>a.date<b.date?-1:1)};
const notaKey=s=>s.toUpperCase().replace(/[^A-Z0-9]/g,'');
const expMates=r=>S.exp.rows.filter(x=>x.id!==r.id&&x.st!=='tolak'&&notaKey(x.nota)===notaKey(r.nota)).map(x=>`${nm(x.uid)} ${x.qty} pcs`).join(', ');
function expTable(rows,who){
  return `<div class="scroll"><table class="stack"><thead><tr>${who?'<th>Nama</th>':''}<th>Tanggal</th><th>Nomor nota</th><th>Konsumen</th><th>Jenis</th><th>Jumlah</th><th>Insentif</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr>${who?`<td><b>${esc(nm(r.uid))}</b></td>`:''}<td>${fdate(r.date)}</td><td><b>${esc(r.nota)}</b></td><td>${esc(r.cust||'–')}</td><td>${esc(expKind(r.k).n)}</td><td>${r.qty} pcs${r.job?`<div class="small">${esc(kjN(r.job))}${r.pn?`, didampingi ${esc(r.pn)}`:''}</div>`:''}${r.tot>r.qty?`<div class="small muted">dari ${r.tot} di nota${who&&expMates(r)?'. '+esc(expMates(r)):''}</div>`:''}</td><td>${rupiah(r.st==='tolak'?0:expKind(r.k).rp*r.qty)}</td><td>${expChip(r)}${r.mnote?`<div class="small">${esc(r.mnote)}</div>`:''}</td><td>${S.mgr?`<button data-act="expcek" data-id="${esc(r.id)}">${r.st?'Ubah':'Cek'}</button>`:!S.own&&!r.st?`<button data-act="expdel" data-id="${esc(r.id)}">Hapus</button>`:''}</td></tr>`).join('')}</tbody></table></div>`;
}
// Pilihan tanggal dan jam format 24 jam. Nilainya disimpan di input tersembunyi (YYYY-MM-DDTHH:mm)
const p2=n=>String(n).padStart(2,'0'),dayLbl=d=>{const t=tdy(),x=fdate(d).replace(/ \d{4}$/,'');return d===t?`Hari ini (${x})`:d===addDays(t,1)?`Besok (${x})`:d===addDays(t,-1)?`Kemarin (${x})`:x};
function dtBox(id,val,from,to){
  const [d,c]=(val||'T').split('T'),[h,m]=(c||':').split(':'),ds=[];for(let i=from;i<=to;i++)ds.push(addDays(tdy(),i));if(d&&!ds.includes(d))ds.unshift(d);
  const o=(a,s,e)=>`<option value="">${e}</option>`+a.map(x=>`<option ${x===s?'selected':''}>${x}</option>`).join(''),n=k=>Array.from({length:k},(_,i)=>p2(i));
  return `<div class="dtx" data-for="${esc(id)}"><input type="hidden" id="${esc(id)}" value="${esc(val||'')}"><select data-dt="d" id="${esc(id)}-d"><option value="">Tanggal</option>${ds.map(x=>`<option value="${x}" ${x===d?'selected':''}>${dayLbl(x)}</option>`).join('')}</select><select data-dt="h" aria-label="Jam">${o(n(24),h,'Jam')}</select><b>.</b><select data-dt="m" aria-label="Menit">${o(n(60),m,'Mnt')}</select><span>WIB</span></div>`;
}
function dtSet(id,v){
  const x=$('#'+id),b=x.parentNode,[d,c]=v.split('T'),[h,m]=c.split(':'),s=b.querySelector('[data-dt=d]');x.value=v;
  if(![...s.options].some(o=>o.value===d))s.add(new Option(dayLbl(d),d));
  s.value=d;b.querySelector('[data-dt=h]').value=h;b.querySelector('[data-dt=m]').value=m;
}
document.addEventListener('change',e=>{
  if(!e.target.matches('[data-dt]'))return;const b=e.target.closest('.dtx'),g=k=>b.querySelector(`[data-dt=${k}]`).value,x=b.querySelector('input');
  x.value=g('d')&&g('h')&&g('m')?`${g('d')}T${g('h')}:${g('m')}`:'';x.dispatchEvent(new Event('change',{bubbles:true}));
});
// Target selesai. Kalau jenisnya punya jam buka, yang dihitung hanya waktu selama toko buka
function dueOf(c,rec){
  let t=wms(rec),left=c.h*36e5;if(!c.buka)return wfm(t+left);
  for(;;){const d=Math.floor(t/864e5)*864e5,[o,z]=((S.jd.buka||{})[wfm(d).slice(0,10)]||c.buka).map(x=>mnt(x)*6e4);t=Math.max(t,d+o);const room=d+z-t;if(room>0){if(left<=room)return wfm(t+left);left-=room}t=d+864e5}
}
// Order masuk dan target selesai. Waktu memakai jam server (WIB) saat data dimuat, ditambah waktu berjalan
const wms=s=>Date.UTC(+s.slice(0,4),s.slice(5,7)-1,+s.slice(8,10),+s.slice(11,13),+s.slice(14,16)),wfm=n=>new Date(n).toISOString().slice(0,16).replace('T',' ');
const nowW=()=>wms(S.exp.now||'2026-01-01 00:00')+Date.now()-S.expAt;
const durT=n=>n<1?'kurang dari 1 menit':n>=1440?Math.floor(n/1440)+' hari'+(Math.floor(n%1440/60)?' '+Math.floor(n%1440/60)+' jam':''):lama(n).trim();
const ordOpen=()=>S.exp.ords.filter(o=>!o.done).sort((a,b)=>a.due<b.due?-1:1);
const ordLeft=o=>o.tot-o.by.reduce((s,x)=>s+x.q,0),ordMin=o=>Math.trunc((wms(o.due)-(o.done?wms(o.done):nowW()))/6e4);
const wday=s=>{const d=s.slice(0,10),t=tdy();return (d===t?'Hari ini':d===addDays(t,1)?'Besok':d===addDays(t,-1)?'Kemarin':fdate(d))+', '+jam(s)+' WIB'};
function ordChip(o){
  const n=ordMin(o);
  if(o.done)return n<0?`<span class="chip c-bad">Selesai, terlambat ${durT(-n)}</span>`:'<span class="chip c-ok">Selesai tepat waktu</span>';
  return n<0?`<span class="chip c-bad">Terlambat ${durT(-n)}</span>`:n<=120?`<span class="chip c-wait">Segera, sisa ${durT(n)}</span>`:`<span class="chip c-none">Sisa ${durT(n)}</span>`;
}
function ordTable(list){
  return `<div class="scroll"><table class="stack"><thead><tr><th>Nota</th><th>Jenis</th><th>Barang</th><th>Diterima</th><th>Target selesai</th><th></th></tr></thead><tbody>${list.map(o=>`<tr><td><b>${esc(o.nota)}</b><div class="small muted">${esc(o.cust)}</div></td><td>${esc(expKind(o.k).n)}<div class="small muted">Outlet ${esc(o.out)}</div></td><td>${o.done||!o.by.length?`${o.tot} pcs`:`<b>Sisa ${ordLeft(o)}</b> dari ${o.tot} pcs`}<div class="small muted">${o.by.length?o.by.map(x=>esc(x.n)+' '+x.q).join(', '):'Belum dikerjakan'}</div></td><td>${wday(o.rec)}${o.who?`<div class="small muted">oleh ${esc(o.who)}</div>`:''}</td><td><b>${wday(o.due)}</b><div>${ordChip(o)}</div>${o.done?`<div class="small muted">Selesai ${wday(o.done)}${o.by.some(x=>!x.ok)?', menunggu dicek':', sudah dicek'}</div>`:''}</td><td>${!o.done&&S.view==='emp'?`<button class="acc" data-act="orddo" data-id="${esc(o.id)}">Sudah dikerjakan</button> `:''}${!o.by.length&&(S.mgr||o.mine)?`<button data-act="orddel" data-id="${esc(o.id)}">Hapus</button>`:''}</td></tr>`).join('')}</tbody></table></div>`;
}
function ordBoard(){
  const a=ordOpen(),late=a.filter(o=>ordMin(o)<0).length,cut=addDays(tdy(),-7),d=S.exp.ords.filter(o=>o.done&&o.done>=cut).sort((x,y)=>x.done<y.done?1:-1),w=d.filter(o=>o.by.some(x=>!x.ok)).length;
  return `<section class="sec" id="ordSec"><h2>Order express belum selesai${a.length?` <span class="badge">${a.length}</span>`:''}</h2>${late?`<p class="locbad">${late} order sudah lewat target selesai. Kerjakan sekarang.</p>`:''}${S.own?'':'<p><button data-act="ordnew">Input order masuk</button></p>'}${a.length?ordTable(a):'<div class="empty">Semua order express sudah selesai.</div>'}${S.mgr&&w?`<p>${w} order selesai menunggu kamu cek. <button data-act="go" data-to="target">Cek di Performa</button></p>`:''}${d.length?`<details class="lv" data-key="orddone" style="margin-top:12px" ${S.open.orddone?'open':''}><summary><span>Selesai 7 hari terakhir</span><span>${d.length} order, ${d.filter(o=>ordMin(o)<0).length} terlambat</span></summary><div style="padding:8px 14px 14px">${ordTable(d)}</div></details>`:''}</section>`;
}
// Peringatan di halaman lain, supaya order yang mendesak tetap terlihat
function ordAlert(){
  const to=S.view==='mgr'?'dash':'home';if(S.detail||S.tab===to||S.tab==='express')return'';
  const a=ordOpen(),l=a.filter(o=>ordMin(o)<0).length,s=a.filter(o=>ordMin(o)>=0&&ordMin(o)<=120).length;
  return l||s?`<div class="note"><b>Order express:</b> ${[l&&l+' terlambat',s&&s+' harus selesai dalam 2 jam'].filter(Boolean).join(', ')}. <button class="lnk" data-act="go" data-to="${to}">Lihat</button></div>`:'';
}
const ordInfo=x=>{const o=S.exp.ords.find(o=>notaKey(o.nota)===notaKey(x.nota));return o?`<p>Diterima ${wday(o.rec)}. Target selesai ${wday(o.due)}. ${ordChip(o)}</p>`:''};
function openOrd(){
  const r=S.view==='emp'?absOpen():null;
  if(S.view==='emp'&&(!r||r.end)){toast('Absen masuk dulu. Order masuk diinput karyawan yang sedang shift.');return}
  openDlg(`<div class="ghd"><h2 style="margin:0">Input order masuk</h2><button data-o="close">Tutup</button></div><div class="row" style="margin-top:14px"><div><label class="f" for="oNota">Nomor nota</label><input id="oNota" maxlength="40" autocomplete="off"></div><div><label class="f" for="oCust">Nama konsumen</label><input id="oCust" maxlength="60" autocomplete="off"></div></div><div class="row" style="margin-top:14px"><div><label class="f" for="oKind">Jenis express</label><select id="oKind"><option value="">Pilih jenis</option>${S.exp.cfg.map(c=>`<option value="${c.k}">${c.n}</option>`).join('')}</select></div><div><label class="f" for="oTot">Jumlah barang di nota</label><input id="oTot" type="number" inputmode="numeric" min="1" max="200"></div></div><div class="row" style="margin-top:14px"><div><label class="f" for="oRec-d">Waktu diterima</label>${dtBox('oRec',wfm(nowW()).replace(' ','T'),-1,0)}</div><div><label class="f" for="oDue-d">Target selesai</label>${dtBox('oDue','',0,7)}</div></div><p class="small muted">Target selesai terisi otomatis dari jenis express. ${S.exp.cfg.filter(c=>c.buka).map(c=>`${c.n} hanya dihitung selama toko buka, ${c.buka.map(x=>x.replace(':','.')).join('–')} WIB. `).join('')}Ubah kalau janji ke konsumen berbeda.</p>${r?`<p class="small muted">Outlet ${esc(r.out)}, sesuai absenmu.</p>`:`<label class="f" for="oOut">Outlet</label><select id="oOut"><option value="">Pilih outlet</option>${S.abs.cfg.outlet.map(o=>`<option>${o}</option>`).join('')}</select>`}<div class="gfoot"><button class="pri" data-o="save">Simpan order</button></div>`);
}
function openDo(id){
  const t=tdy(),y=addDays(t,-1),a=ordOpen();
  openDlg(`<div class="ghd"><h2 style="margin:0">Order yang kamu kerjakan</h2><button data-o="close">Tutup</button></div><label class="f" for="wOrd" style="margin-top:14px">Nota</label><select id="wOrd">${a.map(o=>`<option value="${esc(o.id)}" ${o.id===id?'selected':''}>${esc(o.nota)} · ${esc(o.cust)} · sisa ${ordLeft(o)} pcs</option>`).join('')}</select><div class="row" style="margin-top:14px"><div><label class="f" for="wQty">Jumlah yang kamu kerjakan</label><input id="wQty" type="number" inputmode="numeric" min="1" max="200"></div><div><label class="f" for="wDay">Tanggal dikerjakan</label><select id="wDay"><option value="${t}">Hari ini, ${fdate(t)}</option><option value="${y}">Kemarin, ${fdate(y)}</option></select></div></div><label class="f" for="wJob" style="margin-top:14px">Jenis pekerjaan</label><select id="wJob">${kjOpt('')}</select><div id="wPbox"></div><p class="small muted">Isi setelah selesai dikerjakan. Lebih dari satu jenis pekerjaan? Simpan satu per satu. Dikerjakan berdua? Masing-masing isi jumlahnya sendiri.</p><div class="gfoot"><button class="pri" data-o="work">Simpan</button></div>`);
}
$('#dlg').addEventListener('change',e=>{
  if(e.target.id==='wJob'){const k=e.target.value;$('#wPbox').innerHTML=k&&kjNeed(k)?`<p class="small" style="margin:10px 0 6px">${kjWhy(k)}</p><label class="f" for="wPend">Pendamping</label><select id="wPend">${kjPend(k,'')}</select>`:'';return}
  if(e.target.id!=='oKind'&&e.target.id!=='oRec')return;
  const c=S.exp.cfg.find(x=>x.k===$('#oKind').value),r=$('#oRec').value;if(c&&r)dtSet('oDue',dueOf(c,r).replace(' ','T'));
});
$('#dlg').addEventListener('click',async e=>{
  const b=e.target.closest('[data-o]');if(!b)return;const a=b.dataset.o,v=i=>$(i)?.value.trim()||'';
  if(a==='close'){closeG();return}
  const bad=a==='save'?(!/\d/.test(v('#oNota'))?'Isi nomor nota order express.':v('#oCust').length<2?'Isi nama konsumen sesuai nota.':!v('#oKind')?'Pilih jenis express dulu.':!(+v('#oTot')>=1)?'Isi jumlah barang di nota.':!v('#oRec')||!v('#oDue')?'Isi waktu diterima dan target selesai.':$('#oOut')&&!v('#oOut')?'Pilih outlet dulu.':''):(!(+v('#wQty')>=1)?'Isi jumlah barang yang kamu kerjakan.':!v('#wJob')?'Pilih jenis pekerjaan dulu.':$('#wPend')&&!v('#wPend')?'Pilih pendamping dulu.':'');
  if(bad){toast(bad);return}
  const tx=b.textContent;b.disabled=true;b.textContent='Menyimpan…';
  try{
    if(a==='save')await call('api_order',S.auth,{nota:v('#oNota'),cust:v('#oCust'),k:v('#oKind'),tot:v('#oTot'),rec:v('#oRec'),due:v('#oDue'),out:v('#oOut')});
    else await call('api_express',S.auth,{ord:v('#wOrd'),qty:v('#wQty'),date:v('#wDay'),job:v('#wJob'),pend:v('#wPend')});
    const o=S.exp.ords.find(x=>x.id===v('#wOrd')),q=+v('#wQty'),dy=v('#wDay');closeG();toast(a==='save'?'Order masuk tersimpan.':`Tersimpan. Insentif ${potTx(expKind(o.k).rp*q,S.me,dy)}.`);await load();
  }catch(x){toast(msg(x));b.disabled=false;b.textContent=tx}
});
function vExpress(){
  const m=curMonth(),x=expOf(S.me,m),rows=expRows(S.me,m);
  return `<p><button class="lnk" data-act="go" data-to="home">← Menu</button></p>`+ordBoard()+`<section class="hero"><div class="lvcard"><div class="lvbig" style="font-size:clamp(40px,9vw,64px)">${rupiah(x.rp)}<small>insentif express ${monthLabel(m)}, dari ${x.q} pcs</small></div><div class="small" style="opacity:.85">${S.exp.cfg.map(c=>`${c.n}: ${rupiah(c.rp)} per pcs`).join('<br>')}</div></div><div class="panel"><h2>Cara kerjanya</h2><ol style="margin:0;padding-left:20px"><li>Ada order express masuk, karyawan yang sedang shift menekan <b>Input order masuk</b>.</li><li>Selesai mengerjakan, tekan <b>Sudah dikerjakan</b> di nota itu dan isi jumlah barang yang kamu kerjakan.</li><li>Dikerjakan berdua? Masing-masing isi jumlahnya sendiri.</li><li>Manajer mengecek hasilnya.</li></ol></div></section><section class="sec"><h2>Pengerjaanku ${monthLabel(m)}</h2><div style="margin-bottom:14px">${monthSel()}</div>${rows.length?expTable(rows):'<div class="empty">Belum ada order express yang kamu kerjakan bulan ini.</div>'}</section>`;
}
function expMgr(){
  const w=expWait(),m=tdy().slice(0,7),done=S.exp.rows.filter(r=>r.st&&r.date.slice(0,7)===m).sort((a,b)=>a.date<b.date?1:-1);
  return `<section class="sec" id="expSec"><h2>Order express${w.length?` <span class="badge">${w.length}</span>`:''}</h2>${w.length?`<p class="small muted">${S.mgr?'Cocokkan nomor nota, nama konsumen, jenis, dan jumlahnya dengan nota.':'Menunggu dicek Manajer.'}</p>`+expTable(w,1):'<div class="empty">Tidak ada nota express yang menunggu dicek.</div>'}${done.length?`<details class="lv" data-key="expdone" style="margin-top:12px" ${S.open.expdone?'open':''}><summary><span>Sudah dicek ${monthLabel(m)}</span><span>${done.length} nota</span></summary><div style="padding:8px 14px 14px">${expTable(done,1)}</div></details>`:''}</section>`;
}
function openExp(x){
  if(!x)return;R={x};
  openDlg(`<div class="ghd"><h2 style="margin:0">Cek nota ${esc(x.nota)}</h2><button data-r="close">Tutup</button></div><p><b>${esc(nm(x.uid))}</b> · ${fdate(x.date)} · ${esc(expKind(x.k).n)}</p><p>Konsumen: <b>${esc(x.cust||'–')}</b></p><p>Dikerjakan <b>${x.qty} pcs</b> dari ${x.tot} pcs di nota.${x.job?` Pekerjaan: <b>${esc(kjN(x.job))}</b>${x.pn?`, didampingi ${esc(x.pn)}`:''}.`:''} Insentif <b>${potTx(expKind(x.k).rp*x.qty,x.uid,x.date)}</b>.${expMates(x)?`<br>Karyawan lain di nota ini: ${esc(expMates(x))}.`:''}</p>${ordInfo(x)}<label class="f" for="ckNote">Alasan (wajib kalau ditolak)</label><textarea id="ckNote" maxlength="300" placeholder="Misalnya: di nota tertulis express 1 hari">${esc(x.mnote||'')}</textarea><div class="gfoot"><button data-r="xno">Tolak</button><button class="pri" data-r="acc">Sesuai</button></div>`);
}

// ---- absensi ----
// Special day: jamnya ada di kodenya, contoh SD1000-1500
const spJam=s=>{const m=/^SD(\d\d)(\d\d)-(\d\d)(\d\d)$/.exec(s||'');return m?[m[1]+':'+m[2],m[3]+':'+m[4]]:null},shH=s=>S.abs.cfg.shift[s]||spJam(s);
const shNm=s=>s==='Full'?'Full shift':spJam(s)?'Special day':'Shift '+esc(s);
const mnt=t=>+t.slice(0,2)*60+ +t.slice(3,5),jam=t=>t?t.slice(11,16).replace(':','.'):'–',shJam=s=>(shH(s)||['','']).map(x=>x.replace(':','.')).join('–');
const lama=n=>(n>=60?Math.floor(n/60)+' jam ':'')+(n%60?n%60+' menit':'');
const absOn=(uid,d)=>S.abs.rows.find(r=>r.uid===uid&&r.date===d);
const absOpen=()=>absOn(S.me,tdy())||(new Date().getHours()<6?S.abs.rows.find(r=>r.uid===S.me&&r.date===addDays(tdy(),-1)&&!r.end):null)||null;
function telat(r){const s=shH(r.sh);if(!s)return 0;const n=mnt(r.in.slice(11))-mnt(s[0]);return n>S.abs.cfg.tol?n:0}
const cepat=r=>{const s=shH(r.sh);return s&&r.end&&r.end.slice(0,10)===r.date?Math.max(0,mnt(s[1])-mnt(r.end.slice(11))):0};
const absChip=r=>!r?'<span class="chip c-none">Belum absen</span>':telat(r)?`<span class="chip c-bad">Terlambat ${lama(telat(r)).trim()}</span>`:'<span class="chip c-ok">Tepat waktu</span>';
const endTxt=r=>r.end?`${jam(r.end)}${r.end.slice(0,10)!==r.date?' (besoknya)':''}${cepat(r)?`<div class="small muted">${lama(cepat(r)).trim()} lebih awal</div>`:''}`:r.date<tdy()?'<span class="small muted">Tidak absen pulang</span>':'–';
const absRows=(uid,m)=>S.abs.rows.filter(r=>r.uid===uid&&r.date.slice(0,7)===m).sort((a,b)=>a.date<b.date?1:-1);
function absSum(uid,m){const a=absRows(uid,m),l=a.filter(telat);return{n:a.length,l:l.length,mnt:l.reduce((s,r)=>s+telat(r),0),s1:a.filter(r=>r.sh==='1').length,s2:a.filter(r=>r.sh==='2').length,sf:a.filter(r=>r.sh==='Full').length,sp:a.filter(r=>spJam(r.sh)).length}}
function absTable(rows,day){
  return `<div class="scroll"><table class="stack"><thead><tr><th>${day?'Nama':'Tanggal'}</th><th>Shift</th><th>Outlet</th><th>Masuk</th><th>Pulang</th><th>Keterangan</th><th></th></tr></thead><tbody>${rows.map(({u,r})=>`<tr><td><b>${day?esc(nm(u)):fdate(r.date)}</b></td><td>${r?`${shNm(r.sh)}<div class="small muted">${shJam(r.sh)}</div>`:'–'}</td><td>${r?esc(r.out)+(r.out2&&r.out2!==r.out?`<div class="small muted">pulang di ${esc(r.out2)}</div>`:''):'–'}</td><td>${r?jam(r.in):'–'}</td><td>${r?endTxt(r):'–'}</td><td>${!r&&day&&izTag(u,day)||absChip(r)}</td><td>${r?`<button data-act="absfoto" data-id="${esc(r.id)}">Lihat foto</button>`:''}</td></tr>`).join('')}</tbody></table></div>`;
}
function absCard(){
  const r=absOpen(),c=S.abs.cfg;if(!c.outlet.length)return'';
  return `<section class="sec"><div class="panel"><h2>Absensi hari ini</h2>${r?`<p>${absChip(r)} ${shNm(r.sh)} (${shJam(r.sh)}), outlet ${esc(r.out)}. Masuk ${jam(r.in)}${r.end?`, pulang ${jam(r.end)}`:''}.</p>`:`<p class="muted">Kamu belum absen masuk. Lewat ${c.tol} menit dari jam mulai shift dihitung terlambat. Absen hanya bisa di outlet, dalam radius ${c.radius} m.</p>`}<div class="acts">${!r?'<button class="acc" data-act="absen" data-k="masuk">Absen masuk</button>':!r.end?'<button class="acc" data-act="absen" data-k="pulang">Absen pulang</button>':''}<button data-act="go" data-to="absen">Riwayat absensi</button></div></div></section>`;
}
function absMonth(uid,m){
  const s=absSum(uid,m),rows=absRows(uid,m);
  return tiles([['Hari masuk',s.n],['Terlambat',s.l+' kali'],['Total terlambat',s.mnt?lama(s.mnt).trim():'0 menit'],['Shift 1 / 2 / Full',s.s1+' / '+s.s2+' / '+s.sf],...(s.sp?[['Special day',s.sp]]:[])])+(rows.length?absTable(rows.map(r=>({u:uid,r}))):'<div class="empty">Belum ada absensi bulan ini.</div>');
}
const vAbsen=()=>`<p><button class="lnk" data-act="go" data-to="home">← Menu</button></p>${absCard()}<section class="sec"><h2>Absensi ${monthLabel(curMonth())}</h2><div style="margin-bottom:14px">${monthSel()}</div>${absMonth(S.me,curMonth())}</section>`;
function absGagal(m){
  const ids=staffIds(),l=(S.abs.gagal||[]).filter(r=>r.t.slice(0,7)===m&&ids.includes(r.uid)).sort((a,b)=>a.t<b.t?1:-1),top=l.slice(0,50);
  const akhir=r=>{const d=r.t.slice(0,10),a=absOn(r.uid,d),z=a&&(r.k==='pulang'?a.end:a.in);return !r.k?'':z&&z>=r.t?`<span class="chip c-ok">Berhasil ${jam(z)}</span>`:z?'<span class="muted">Sudah absen sebelumnya</span>':`<span class="chip c-bad">Belum absen ${r.k}</span>`};
  const sb=m=>m.charAt(0).toUpperCase()+m.slice(1);
  return `<h3 style="margin:22px 0 8px" id="absGagal">Gagal absen ${monthLabel(m)}</h3>${l.length?`<p class="small">${ids.map(u=>[nm(u),l.filter(r=>r.uid===u).length]).filter(x=>x[1]).map(x=>`<b>${esc(x[0])}</b> ${x[1]} kali`).join(', ')}.</p><div class="scroll"><table class="stack"><thead><tr><th>Waktu</th><th>Nama</th><th>Absen</th><th>Alasan</th><th>Jarak dari outlet</th><th>Hasil akhir</th></tr></thead><tbody>${top.map(r=>`<tr><td>${fdate(r.t.slice(0,10))}<div class="small muted">${jam(r.t)} WIB</div></td><td><b>${esc(nm(r.uid))}</b></td><td>${r.k?sb(r.k):'–'}${r.out?`<div class="small muted">Outlet ${esc(r.out)}</div>`:''}</td><td>${esc(sb(r.m))}</td><td>${r.d!==''?`<b>${mtr(+r.d)}</b>${r.ac!==''?`<div class="small muted">akurasi GPS ${esc(r.ac)} m</div>`:''}`:'–'}</td><td>${akhir(r)||'–'}</td></tr>`).join('')}</tbody></table></div>${l.length>50?`<p class="small muted">Yang tampil 50 kejadian terakhir dari ${l.length}.</p>`:''}`:'<div class="empty">Belum ada gagal absen yang tercatat bulan ini.</div>'}<p class="small muted">Tercatat kalau kirim absen ditolak, atau halaman absen ditutup padahal lokasi belum sesuai. Kalau HP tidak ada internet, kejadiannya tidak bisa tercatat.</p>`;
}
function absBoss(){
  const ids=staffIds();if(!ids.length)return'';
  const t=tdy(),d=S.absDay&&S.absDay<=t?S.absDay:t,m=d.slice(0,7),a=ids.map(u=>({u,r:absOn(u,d)})).sort((x,y)=>(x.r?x.r.in:'~')<(y.r?y.r.in:'~')?-1:1),ok=a.filter(x=>x.r),lt=ok.filter(x=>telat(x.r)).length;
  return `<section class="sec" id="absSec"><h2>Absensi karyawan</h2><div style="margin-bottom:14px"><label class="f" for="absDay">Tanggal</label><input id="absDay" type="date" style="max-width:240px" min="${addDays(t,-100)}" max="${t}" value="${d}"></div>${tiles([['Sudah masuk',ok.length+' dari '+a.length],['Tepat waktu',ok.length-lt],['Terlambat',lt],...S.abs.cfg.outlet.map(o=>['Di outlet '+o,ok.filter(x=>x.r.out===o).length])])}${absTable(a,d)}<h3 style="margin:22px 0 8px">Rekap ${monthLabel(m)}</h3><div class="scroll"><table class="stack"><thead><tr><th>Nama</th><th>Hari masuk</th><th>Terlambat</th><th>Total terlambat</th><th>Shift 1 / 2 / Full</th></tr></thead><tbody>${ids.map(u=>{const s=absSum(u,m);return `<tr><td><b>${esc(nm(u))}</b></td><td>${s.n} hari</td><td>${s.l} kali</td><td>${s.mnt?lama(s.mnt):'0 menit'}</td><td>${s.s1} / ${s.s2} / ${s.sf}${s.sp?`<div class="small muted">Special day ${s.sp}</div>`:''}</td></tr>`}).join('')}</tbody></table></div><p class="small muted">Terlambat kalau absen masuk lebih dari ${S.abs.cfg.tol} menit setelah jam mulai shift. Lama terlambat dihitung dari jam mulai shift.</p>${absGagal(m)}</section>`;
}
// Kamera langsung di halaman; kalau diblokir HP atau browser, pakai aplikasi kamera lewat input foto
let A=null;
function jarak(la,lo,t){const k=Math.PI/180,a=Math.sin((t[0]-la)*k/2),b=Math.sin((t[1]-lo)*k/2);return 12742000*Math.asin(Math.sqrt(a*a+Math.cos(la*k)*Math.cos(t[0]*k)*b*b))}
const mtr=d=>d>=1000?(d/1000).toFixed(1).replace('.',',')+' km':Math.ceil(d)+' m';
// GPS sering bergeser, jadi dipakai bacaan terdekat ke outlet yang dipilih dalam 60 detik terakhir
function posNow(){
  const o=$('#abOut')?.value,t=S.abs.cfg.titik[o];if(!A||!t)return null;
  return A.pos.filter(p=>Date.now()-p.t<6e4).map(p=>({...p,o,d:jarak(p.la,p.lo,t)})).sort((x,y)=>x.d-y.d)[0]||null;
}
function posTxt(){
  const e=$('#abL');if(!A||!e)return;const p=posNow(),R=S.abs.cfg.radius;
  e.className=p?(p.d<=R?'locok':'locbad'):'small muted';
  e.textContent=p?(p.d<=R?`Kamu di outlet ${p.o}. Absen bisa dikirim.`:`Kamu ${mtr(p.d)} dari outlet ${p.o} (akurasi GPS ${Math.round(p.ac)} m). Absen hanya bisa dalam radius ${R} m.`):A.perr?A.perr:!$('#abOut').value?'Pilih outlet untuk mengecek jarak.':'Mencari lokasi…';
}
// Gagal absen dicatat untuk Manajer dan Owner: saat Kirim ditolak, atau dialog ditutup padahal lokasinya belum memenuhi syarat
function absLapor(ps,tutup){
  const R=S.abs.cfg.radius,izin=/^Izin lokasi/.test(A.perr),o=$('#abOut')?.value||'',n=Date.now();
  if(A.lap&&(tutup||n-A.lap<1e4))return;A.lap=n;
  const m='Absen gagal: '+(ps?'lokasi di luar radius '+R+' m':izin?'izin lokasi di HP ditolak':'lokasi HP belum didapat')+(tutup?', lalu ditutup':'');
  call('api_galat',S.auth,{m,ab:{k:A.k,out:o,d:ps?Math.ceil(ps.d):'',ac:ps?Math.round(ps.ac):''}}).catch(()=>{});
}
function camOff(){if(A&&!A.ok&&S.auth){const p=posNow();if(p?p.d>S.abs.cfg.radius:A.perr)absLapor(p,1)}if(A){navigator.geolocation?.clearWatch(A.wid);clearInterval(A.tm)}if(A&&A.st)A.st.getTracks().forEach(t=>t.stop());A=null}
async function openAbsen(k){
  const c=S.abs.cfg,r=absOpen(),jt=k==='masuk'?jdOf(S.me,tdy()).split('|'):[];A={k,foto:'',pos:[],perr:'',src:'kamera'};const me=A;
  openDlg(`<div class="ghd"><h2 style="margin:0">Absen ${k}</h2><button data-b="close">Tutup</button></div><div class="row" style="margin-top:14px">${k==='masuk'?`<div><label class="f" for="abSh">Shift</label><select id="abSh"><option value="">Pilih shift</option>${(spJam(jt[0])?[jt[0]]:Object.keys(c.shift)).map(s=>`<option value="${s}" ${jt[1]&&jt[0]===s?'selected':''}>${shNm(s)}, ${shJam(s)} WIB</option>`).join('')}</select></div>`:''}<div><label class="f" for="abOut">Outlet</label><select id="abOut"><option value="">Pilih outlet</option>${c.outlet.map(o=>`<option ${(k==='pulang'&&r?r.out:jt[1])===o?'selected':''} value="${o}">Juragan Bilas ${o}</option>`).join('')}</select></div></div><div class="cam"><video id="abV" playsinline muted autoplay></video><img id="abI" alt="Foto selfie" hidden><p id="abM" class="small">Membuka kamera…</p></div><input id="abF" type="file" accept="image/*" capture="user" hidden><p class="small muted" id="abL">Mencari lokasi…</p><div class="gfoot"><button data-b="snap" id="abS" disabled>Ambil foto</button><button class="pri" data-b="send" id="abK" disabled>Kirim absen ${k}</button></div><p class="small muted">Jam dicatat otomatis saat dikirim. Foto dan lokasi hanya bisa dilihat kamu, Manajer, dan Owner.</p>`);
  if(navigator.geolocation)me.wid=navigator.geolocation.watchPosition(p=>{me.perr='';me.pos=me.pos.slice(-59).concat({la:p.coords.latitude,lo:p.coords.longitude,ac:p.coords.accuracy,t:Date.now()});posTxt()},e=>{me.perr=e.code===1?'Izin lokasi ditolak. Izinkan lokasi untuk browser ini di pengaturan HP, lalu buka ulang aplikasi.':'Lokasi belum didapat. Nyalakan GPS dan coba dekat pintu.';posTxt()},{enableHighAccuracy:true,timeout:20000,maximumAge:0});else me.perr='HP ini tidak mendukung lokasi.';
  me.tm=setInterval(posTxt,3000);posTxt();
  await camOn(me);
}
async function camOn(me){
  try{
    const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640}},audio:false});
    if(A!==me||!$('#abV')){st.getTracks().forEach(t=>t.stop());return}
    me.st=st;const v=$('#abV');v.srcObject=st;await v.play().catch(()=>{});$('#abM').hidden=true;$('#abS').disabled=false;
  }catch(e){if(A!==me||!$('#abV'))return;me.file=true;$('#abV').hidden=true;$('#abM').hidden=false;$('#abM').textContent='Tekan Ambil foto untuk membuka kamera depan HP.';$('#abS').disabled=false}
}
function shrink(el,w,h){
  const s=Math.min(w,h),c=document.createElement('canvas');
  for(const [px,q] of [[360,.7],[320,.6],[280,.5],[220,.45],[160,.4]]){c.width=c.height=px;c.getContext('2d').drawImage(el,(w-s)/2,(h-s)/2,s,s,0,0,px,px);const d=c.toDataURL('image/jpeg',q);if(d.length<=38000)return d}
  throw new Error('Foto terlalu besar. Coba lagi.');
}
function setFoto(d,src){A.foto=d;A.src=src;$('#abI').src=d;$('#abI').hidden=false;$('#abV').hidden=true;$('#abM').hidden=true;$('#abS').textContent='Foto ulang';$('#abK').disabled=false}
$('#dlg').addEventListener('change',async e=>{
  if(e.target.id==='abOut'){posTxt();return}
  if(e.target.id!=='abF'||!A||!e.target.files[0])return;const me=A;
  if(Date.now()-e.target.files[0].lastModified>6e5){e.target.value='';toast('Foto itu bukan foto baru. Ambil selfie sekarang dengan kamera.');return}
  try{const u=URL.createObjectURL(e.target.files[0]),i=new Image();i.src=u;await i.decode();URL.revokeObjectURL(u);if(A===me)setFoto(shrink(i,i.naturalWidth,i.naturalHeight),'file')}catch(x){toast('Foto tidak bisa dibaca. Coba lagi.')}
  e.target.value='';
});
$('#dlg').addEventListener('click',async e=>{
  const b=e.target.closest('[data-b]');if(!b)return;const a=b.dataset.b;
  if(a==='close'){closeG();return}
  if(a==='fix'){b.disabled=true;try{await call('api_absenFix',S.auth,{id:b.dataset.id,sh:$('#afSh').value,out:$('#afOut').value});toast('Absensi diperbaiki.');closeG();await load()}catch(x){toast(msg(x));b.disabled=false}return}
  if(!A)return;
  if(a==='snap'){
    if(A.file){$('#abF').click();return}
    if(A.foto){A.foto='';$('#abI').hidden=true;$('#abV').hidden=false;b.textContent='Ambil foto';$('#abK').disabled=true;return}
    const v=$('#abV');if(!v.videoWidth){toast('Kamera belum siap.');return}try{setFoto(shrink(v,v.videoWidth,v.videoHeight),'kamera')}catch(x){toast(msg(x))}return}
  if(a==='send'){
    const sh=$('#abSh')?.value,out=$('#abOut').value,k=A.k;if(k==='masuk'&&!sh){toast('Pilih shift dulu.');return}if(!out){toast('Pilih outlet dulu.');return}
    const ps=posNow();if(!ps||ps.d>S.abs.cfg.radius){absLapor(ps);posTxt();toast($('#abL').textContent);return}
    b.disabled=true;b.textContent='Mengirim…';
    try{const t=await call('api_absen',S.auth,{k,sh,out,foto:A.foto,lok:ps.la.toFixed(6)+','+ps.lo.toFixed(6)+','+Math.round(ps.ac),src:A.src});A.ok=1;closeG();toast(`Absen ${k} tercatat pukul ${jam(t)}.`);await load()}catch(x){toast(msg(x));b.disabled=false;b.textContent='Kirim absen '+k}}
});
async function openFoto(r){
  if(!r)return;const c=S.abs.cfg,map=(l,o)=>{if(!l)return'<span class="muted">Lokasi tidak tersedia</span>';const p=l.split(',');return `<a href="https://www.google.com/maps?q=${encodeURIComponent(p[0]+','+p[1])}" target="_blank" rel="noopener">Lihat lokasi di peta</a> <span class="muted">${c.titik[o]?mtr(jarak(+p[0],+p[1],c.titik[o]))+' dari titik outlet '+esc(o)+', ':''}akurasi ${esc(p[2])} m</span>`};
  const box=(k,t,l,s,o)=>`<div><h3>${k==='m'?'Masuk':'Pulang'} ${jam(t)}</h3><div class="cam"><p class="small" id="af-${k}">${t?'Memuat foto…':'Belum absen pulang'}</p></div>${t?`<p class="small">${map(l,o)}${s==='file'?'<br><span class="muted">Foto dari aplikasi kamera HP</span>':''}</p>`:''}</div>`;
  openDlg(`<div class="ghd"><h2 style="margin:0">${esc(nm(r.uid))} · ${fdate(r.date)}</h2><button data-b="close">Tutup</button></div><p>${absChip(r)} ${shNm(r.sh)} (${shJam(r.sh)}), outlet ${esc(r.out)}</p><div class="catgrid">${box('m',r.in,r.lin,r.fin,r.out)}${box('p',r.end,r.lend,r.fend,r.out2)}</div>${r.ed?`<p class="small muted">Shift atau outlet diperbaiki ${esc(r.ed)}.</p>`:''}${S.mgr?`<div class="gfoot" style="align-items:end"><div class="row" style="flex:1"><div><label class="f" for="afSh">Shift</label><select id="afSh">${Object.keys(c.shift).concat(spHr([r.sh,...staffIds().map(u=>jdOf(u,r.date))])).map(s=>`<option ${s===r.sh?'selected':''} value="${s}">${shNm(s)}${spJam(s)?', '+shJam(s):''}</option>`).join('')}</select></div><div><label class="f" for="afOut">Outlet</label><select id="afOut">${c.outlet.map(o=>`<option ${o===r.out?'selected':''}>${o}</option>`).join('')}</select></div></div><button data-b="fix" data-id="${esc(r.id)}">Simpan perbaikan</button></div>`:''}`);
  try{const f=await call('api_absenFoto',S.auth,r.id);for(const k of ['m','p']){const x=$('#af-'+k);if(!x||!(k==='m'?r.in:r.end))continue;if(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(f[k])){const i=new Image();i.alt='Foto selfie absen';i.src=f[k];x.replaceWith(i)}else x.textContent='Foto tidak ditemukan'}}catch(e){toast(msg(e))}
}

// ---- jadwal shift mingguan ----
const JD0={cfg:{batas:'17:00',ingat:1,mulai:'9999-12-31',maju:3},weeks:[],req:[]},HR=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];
const monC=d=>addDays(d,-((parseYmd(d).getDay()+6)%7)),hari=d=>HR[(parseYmd(d).getDay()+6)%7],tglH=d=>hari(d)+', '+fdate(d).replace(/ \d{4}$/,'');
const jdW=w=>S.jd.weeks.find(x=>x.w===w),jdOf=(uid,d)=>{const x=jdW(monC(d));return x&&x.at&&x.isi[uid]?x.isi[uid][HR.indexOf(hari(d))]||'':''};
// k = tanpa jam, untuk tempat yang jamnya sudah tampil di sebelahnya
const spHr=l=>[...new Set(l.map(v=>(v||'').split('|')[0]).filter(spJam))].sort();
const jdTx=(v,k)=>v==='L'?'Libur':v?`${shNm(v.split('|')[0])}${!k&&spJam(v.split('|')[0])?' '+shJam(v.split('|')[0]):''} · ${esc(v.split('|')[1])}`:'Belum diatur',jdJam=v=>v&&v!=='L'?shJam(v.split('|')[0]):'';
// sp = jam Special day yang sudah ada di hari itu, nw = boleh membuat jam baru
const jdOpt=(v,e,sp=[],nw)=>`<option value="">${e}</option>`+Object.keys(S.abs.cfg.shift).concat(sp).flatMap(s=>S.abs.cfg.outlet.map(o=>s+'|'+o)).concat('L').map(x=>`<option value="${esc(x)}" ${x===v?'selected':''}>${jdTx(x)}</option>`).join('')+(nw?`<option value="SD">${sp.length?'Special day, jam lain…':'Special day, isi jam…'}</option>`:'');
const jdBatas=w=>addDays(w,-1)+' '+S.jd.cfg.batas,jdLate=x=>x.w<S.jd.cfg.mulai?0:Math.max(0,Math.round((wms(x.at)-wms(jdBatas(x.w)))/6e4));
const jdWait=()=>{const ids=staffIds();return S.jd.req.filter(r=>!r.st&&ids.includes(r.uid)).sort((a,b)=>a.date<b.date?-1:1)};
// Minggu yang harus sudah dikirim atau sudah masuk masa pengingat
function jdDue(){
  if(!staffIds().length)return[];const m=monC(tdy()),n=nowW();
  return [m,addDays(m,7)].filter(w=>w>=S.jd.cfg.mulai&&!(jdW(w)||{}).at&&n>=wms(addDays(w,-1-S.jd.cfg.ingat)+' 00:00')).map(w=>({w,late:n>wms(jdBatas(w))}));
}
function jdAlert(){
  if(S.view!=='mgr'||S.detail)return'';const p=S.tab==='jadwal'?0:jdWait().length;
  return jdDue().map(x=>`<div class="note jdrem${x.late?' late':''}" role="status"><b>${x.late?'Jadwal shift terlambat dikirim.':S.own?'Manajer belum mengirim jadwal shift.':'Jadwal shift belum dikirim.'}</b> Untuk ${pLabel('mingguan',x.w)}. Batas kirim: ${tglH(addDays(x.w,-1))} pukul ${jam('0000-00-00 '+S.jd.cfg.batas)} WIB. <button class="lnk" data-act="jdgo" data-w="${x.w}">${S.mgr?'Buat jadwal':'Lihat'}</button></div>`).join('')+(p&&S.mgr?`<div class="note"><b>Permintaan ubah jadwal:</b> ${p} menunggu dicek. <button class="lnk" data-act="go" data-to="jadwal">Lihat</button></div>`:'');
}
const jdReqChip=r=>r.st==='acc'?'<span class="chip c-ok">Di-ACC</span>':r.st==='tolak'?'<span class="chip c-bad">Ditolak</span>':r.date<tdy()?'<span class="chip c-bad">Lewat tanggal</span>':'<span class="chip c-wait">Menunggu Manajer</span>';
function jdNav(w,min,max){return `<div class="acts jdn" style="margin-bottom:14px;align-items:center"><button data-act="jdw" data-w="${addDays(w,-7)}" ${w<=min?'disabled':''} data-lbl="←" aria-label="Minggu sebelumnya">←</button><b>${pLabel('mingguan',w)}</b><button data-act="jdw" data-w="${addDays(w,7)}" ${w>=max?'disabled':''} data-lbl="→" aria-label="Minggu berikutnya">→</button></div>`}
const jdLogs=(l,who)=>`<ul class="small" style="margin:0;padding-inline-start:20px">${l.map(x=>`<li style="margin-bottom:6px">${who?`<b>${esc(nm(x.u))}</b>, `:''}${tglH(x.d)}: ${jdTx(x.a)} menjadi <b>${jdTx(x.b)}</b>. ${x.m?'Permintaan karyawan, di-ACC':'Direvisi'} ${esc(x.by)}, ${wday(x.t)}${x.n?`. ${esc(x.n)}`:''}</li>`).join('')}</ul>`;
// Karyawan
function jdCard(){
  const t=tdy(),row=(l,d)=>{const v=jdOf(S.me,d);return `<div><span class="muted">${l}</span> <b>${jdTx(v,1)}</b>${jdJam(v)?` <span class="muted">${jdJam(v)}</span>`:''}</div>`},nx=addDays(monC(t),7);
  const ch=S.jd.weeks.flatMap(x=>x.log).filter(x=>x.d>=t&&x.t.slice(0,10)>=addDays(t,-3)).sort((a,b)=>a.t<b.t?1:-1),no=S.jd.req.filter(r=>r.st==='tolak'&&r.date>=t&&r.cek.slice(0,10)>=addDays(t,-3));
  return `<section class="sec"><div class="panel"><h2>Jadwal shift</h2>${row('Hari ini:',t)}${row('Besok:',addDays(t,1))}${jdW(nx)?`<p class="small muted" style="margin:8px 0 0">Jadwal ${pLabel('mingguan',nx)} sudah dikirim Manajer.</p>`:''}${ch.length?`<h3 style="margin:14px 0 6px">Jadwalmu berubah</h3>${jdLogs(ch)}`:''}${no.map(r=>`<p class="small"><b>Permintaan ${tglH(r.date)} ditolak.</b> ${esc(r.note)}</p>`).join('')}<div class="acts" style="margin-top:14px"><button data-act="go" data-to="jadwal">Lihat jadwal</button></div></div></section>`;
}
function vJadwalEmp(){
  const t=tdy(),m=monC(t),w=S.jw||m,x=jdW(w),a=x&&x.isi[S.me],rq=S.jd.req.slice().sort((a,b)=>a.at<b.at?1:-1).slice(0,15);
  return `<p><button class="lnk" data-act="go" data-to="home">← Menu</button></p><section class="sec"><h2>Jadwal shift saya</h2>${jdNav(w,addDays(m,-56),addDays(m,7*S.jd.cfg.maju))}${a?`<div class="scroll"><table class="stack"><thead><tr><th>Hari</th><th>Jadwal</th><th>Jam</th><th></th></tr></thead><tbody>${a.map((v,i)=>{const d=addDays(w,i),r=S.jd.req.find(q=>q.date===d&&!q.st);return `<tr><td>${d===t?'<b>Hari ini</b>, ':''}${tglH(d)}</td><td><b>${jdTx(v,1)}</b> ${izTag(S.me,d)}</td><td>${jdJam(v)||'–'}</td><td>${d<t?'':r?jdReqChip(r):`<button data-act="jdask" data-d="${d}">Minta ubah</button>`}</td></tr>`}).join('')}</tbody></table></div>`:'<div class="empty">Jadwal minggu ini belum dikirim Manajer.</div>'}</section>${rq.length?`<section class="sec"><h2>Permintaan perubahan</h2><div class="scroll"><table class="stack"><thead><tr><th>Hari</th><th>Perubahan</th><th>Alasan</th><th>Status</th><th></th></tr></thead><tbody>${rq.map(r=>`<tr><td>${tglH(r.date)}</td><td>${jdTx(r.a)} menjadi <b>${jdTx(r.b)}</b></td><td>${esc(r.why)}</td><td>${jdReqChip(r)}${r.note?`<div class="small">${esc(r.note)}</div>`:''}</td><td>${r.st?'':`<button data-act="jddel" data-id="${esc(r.id)}" data-lbl="Batalkan">Batalkan</button>`}</td></tr>`).join('')}</tbody></table></div></section>`:''}`;
}
function openJdAsk(d){
  const v=jdOf(S.me,d);openDlg(`<div class="ghd"><h2 style="margin:0">Minta ubah jadwal</h2><button data-j="close">Tutup</button></div><p>${tglH(d)}, sekarang <b>${jdTx(v)}</b></p><label class="f" for="jdV">Jadwal yang diminta</label><select id="jdV">${jdOpt('','Pilih jadwal',spHr([v]))}</select><label class="f" for="jdN" style="margin-top:14px">Alasan</label><textarea id="jdN" maxlength="300" placeholder="Misalnya: ada acara keluarga, sudah tukar dengan teman"></textarea><div class="gfoot"><button class="pri" data-j="ask" data-id="${d}">Kirim ke Manajer</button></div>`);
}
// Manajer dan Owner
const jdSum=a=>{const n=k=>a.filter(k).length,l=n(v=>v==='L'),k=n(v=>v&&v!=='L');return `${k} masuk, ${l} libur${k+l<7?`, ${7-k-l} belum diisi`:''}`};
function jdDef(){const m=monC(tdy()),n=addDays(m,7),d=jdDue()[0];return d?d.w:(jdW(m)||{}).at?m:n}
function jdForm(w){if(!S.jf||S.jf.w!==w){const x=jdW(w);S.jf={w,isi:JSON.parse(JSON.stringify(x?x.isi:{})),note:'',dirty:false}}for(const u of staffIds())if(!S.jf.isi[u])S.jf.isi[u]=Array(7).fill('');return S.jf}
function vJadwal(){
  const t=tdy(),m=monC(t),w=S.jw||(S.jw=jdDef()),x=jdW(w),sent=!!(x&&x.at),ids=staffIds(),ed=S.mgr&&w>=m,wait=jdWait();
  if(S.jf&&!S.jf.dirty)S.jf=null;const f=ed?jdForm(w):null,isi=f?f.isi:(x&&(sent||S.mgr)?x.isi:{}),late=sent?jdLate(x):0;
  const old=S.jd.req.filter(r=>r.st&&ids.includes(r.uid)).sort((a,b)=>a.cek<b.cek?1:-1).slice(0,10);
  const rt=(l,act)=>`<div class="scroll"><table class="stack"><thead><tr><th>Nama</th><th>Hari</th><th>Perubahan</th><th>Alasan</th><th>${act?'':'Status'}</th></tr></thead><tbody>${l.map(r=>`<tr><td><b>${esc(nm(r.uid))}</b></td><td>${tglH(r.date)}</td><td>${jdTx(r.a)} menjadi <b>${jdTx(r.b)}</b></td><td>${esc(r.why)}</td><td>${act&&S.mgr?`<button class="acc" data-act="jdcek" data-id="${esc(r.id)}">Cek</button>`:jdReqChip(r)+(r.note?`<div class="small">${esc(r.note)}</div>`:'')}</td></tr>`).join('')}</tbody></table></div>`;
  let h=wait.length?`<section class="sec"><h2>Permintaan ubah jadwal <span class="badge">${wait.length}</span></h2>${rt(wait,1)}</section>`:'';
  h+=`<section class="sec"><h2>Jadwal shift</h2>${jdNav(w,addDays(m,-56),addDays(m,7*S.jd.cfg.maju))}<p>${sent?`<span class="chip ${late?'c-bad':'c-ok'}">${late?'Dikirim terlambat '+lama(late).trim():'Dikirim tepat waktu'}</span> ${esc(x.by)}, ${wday(x.at)}`:`<span class="chip c-wait">${x&&S.mgr?'Draf, belum dikirim':'Belum dikirim'}</span> ${w>=S.jd.cfg.mulai?`Batas kirim ${tglH(addDays(w,-1))} pukul ${jam('0000-00-00 '+S.jd.cfg.batas)} WIB.`:''}`}</p>`;
  const show=ids.concat(Object.keys(isi).filter(u=>!ids.includes(u)&&S.staff.some(s=>s.id===u)&&!ed)),dis=i=>sent&&addDays(w,i)<t;
  if(!ids.length)h+='<div class="empty">Belum ada karyawan.</div>';
  else if(!ed&&!Object.keys(isi).length)h+='<div class="empty">Belum ada jadwal untuk minggu ini.</div>';
  else h+=`<div class="scroll"><table class="stack jdt"><thead><tr><th>Nama</th>${HR.map((n,i)=>`<th>${n} ${+addDays(w,i).slice(8)}</th>`).join('')}</tr></thead><tbody>${show.map(u=>{const a=isi[u]||Array(7).fill('');return `<tr><td><b>${esc(nm(u))}</b><div class="small muted" data-jsum="${esc(u)}">${jdSum(a)}</div>${ed&&!sent?`<select data-jall="${esc(u)}" aria-label="Isi semua hari ${esc(nm(u))}">${jdOpt('','Isi semua hari')}</select>`:''}</td>${a.map((v,i)=>`<td>${ed?`<select data-ju="${esc(u)}" data-ji="${i}" aria-label="${esc(nm(u))}, ${HR[i]}" ${dis(i)?'disabled':''}>${jdOpt(v,'Pilih',spHr(ids.map(q=>(isi[q]||[])[i])),1)}</select>${spHr([v]).length?`<div class="small" style="margin-top:4px">${jdJam(v)}, ${esc(v.split('|')[1])}</div>`:''}`:v?jdTx(v):'–'}${izTag(u,addDays(w,i))}</td>`).join('')}</tr>`}).join('')}</tbody></table></div>`;
  h+=`<p class="small muted">${Object.keys(S.abs.cfg.shift).map(s=>`${shNm(s)} ${shJam(s)}`).join(', ')} WIB. Pakai Full shift untuk menggantikan karyawan yang libur atau tidak masuk. Pakai Special day kalau toko tetap buka di hari besar dengan jam yang berbeda, lalu isi jamnya sendiri.</p>`;
  if(ed&&ids.length){const pr=jdW(addDays(w,-7));h+=sent?`<div class="row" style="margin-top:14px"><div><label class="f" for="jdNote">Catatan revisi untuk karyawan (boleh kosong)</label><input id="jdNote" maxlength="200" autocomplete="off" value="${esc(f.note)}"></div><button class="pri" data-act="jdsave" data-k="1">Simpan revisi</button></div><p class="small muted">Karyawan langsung melihat perubahannya. Hari yang sudah lewat tidak bisa diubah.</p>`:`<div class="acts" style="margin-top:14px"><button class="pri" data-act="jdsave" data-k="1">Kirim ke karyawan</button><button data-act="jdsave" data-k="">Simpan draf</button>${pr?`<button data-act="jdcopy">Salin minggu sebelumnya</button>`:''}</div><p class="small muted">Draf belum terlihat oleh karyawan.</p>`}
  h+='</section>';
  if(sent&&x.log.length)h+=`<section class="sec"><h2>Perubahan setelah dikirim</h2>${jdLogs(x.log.slice().reverse().slice(0,20),1)}</section>`;
  if(old.length)h+=`<section class="sec"><h2>Permintaan yang sudah dijawab</h2>${rt(old)}</section>`;
  const hs=[];for(let q=addDays(m,7);q>=S.jd.cfg.mulai&&q>=addDays(m,-49);q=addDays(q,-7)){const y=jdW(q);if((y&&y.at)||q<=m||jdDue().some(d=>d.w===q))hs.push([q,y])}
  if(hs.length)h+=`<section class="sec"><h2>Ketepatan kirim jadwal</h2><div class="scroll"><table class="stack"><thead><tr><th>Minggu</th><th>Batas</th><th>Dikirim</th><th>Keterangan</th></tr></thead><tbody>${hs.map(([q,y])=>{const o=y&&y.at,l=o?jdLate(y):0,p=nowW()>wms(jdBatas(q));return `<tr><td>${pLabel('mingguan',q)}</td><td>${fdate(addDays(q,-1))}, ${jam('0000-00-00 '+S.jd.cfg.batas)} WIB</td><td>${o?wday(y.at):'–'}</td><td><span class="chip ${o?l?'c-bad':'c-ok':p?'c-bad':'c-wait'}">${o?l?'Terlambat '+lama(l).trim():'Tepat waktu':p?'Belum dikirim, lewat batas':'Belum dikirim'}</span></td></tr>`}).join('')}</tbody></table></div></section>`;
  return h;
}
function openJdCek(r){
  if(!r)return;const o=staffIds().filter(u=>u!==r.uid);
  openDlg(`<div class="ghd"><h2 style="margin:0">Permintaan ${esc(nm(r.uid))}</h2><button data-j="close">Tutup</button></div><p>${tglH(r.date)}: ${jdTx(jdOf(r.uid,r.date))} menjadi <b>${jdTx(r.b)}</b></p><p><b>Alasan:</b> ${esc(r.why)}</p>${o.length?`<h3 style="margin:14px 0 6px">Jadwal karyawan lain hari itu</h3>${o.map(u=>`<div>${esc(nm(u))}: ${jdTx(jdOf(u,r.date))}</div>`).join('')}`:''}<label class="f" for="jdN" style="margin-top:14px">Catatan (wajib kalau ditolak)</label><textarea id="jdN" maxlength="300"></textarea><p class="small muted">Kalau di-ACC, jadwalnya langsung berubah.</p><div class="gfoot"><button data-j="no" data-id="${esc(r.id)}">Tolak</button><button class="pri" data-j="acc" data-id="${esc(r.id)}">ACC, ubah jadwal</button></div>`);
}
// Manajer mengisi jam Special day untuk satu hari, bisa sekaligus untuk karyawan lain
function openSp1(u,i){
  const f=S.jf,d=addDays(f.w,i),v=f.isi[u][i]||'',p=v.split('|'),j=spJam(p[0])||[],l=staffIds().filter(x=>x!==u);
  openDlg(`<div class="ghd"><h2 style="margin:0">Special day, ${tglH(d)}</h2><button data-j="close">Batal</button></div><p>Jam kerja <b>${esc(nm(u))}</b> khusus di hari ini.</p><div class="row">${lbTb('sm','Jam mulai',j[0])}${lbTb('sz','Jam selesai',j[1])}</div><label class="f" for="spO" style="margin-top:14px">Outlet</label><select id="spO"><option value="">Pilih outlet</option>${S.abs.cfg.outlet.map(o=>`<option ${o===p[1]?'selected':''}>${o}</option>`).join('')}</select>${l.length?`<div class="f" style="font-weight:600;font-size:14px;margin-top:18px">Pakai jam ini juga untuk</div><div class="spl">${l.map(x=>`<label><input type="checkbox" data-spu="${esc(x)}"><span>${esc(nm(x))} <span class="small muted">sekarang: ${jdTx(f.isi[x][i])}</span></span></label>`).join('')}</div><p><button class="lnk" data-j="spall">Pilih atau kosongkan semua</button></p><p class="small muted">Outlet mereka tetap. Yang libur atau belum diatur memakai outlet di atas.</p>`:''}<p class="small muted">Terlambat dihitung dari jam mulai ini. Kalau lebih dari 9 jam, sisanya lewat pengajuan lembur.</p><div class="gfoot"><button class="pri" data-j="spok" data-id="${esc(u)}" data-i="${i}" data-w="${f.w}">Pakai jam ini</button></div>`);
}
async function jdSave(b){
  const f=S.jf,k=b.dataset.k,sent=!!(jdW(f.w)||{}).at,ids=staffIds(),bad=ids.find(u=>f.isi[u].some(v=>!v));
  if((k||sent)&&bad){toast(`Jadwal ${nm(bad)} belum lengkap. Isi semua hari, termasuk hari libur.`);return}
  if(sent&&ids.every(u=>f.isi[u].join()===(jdW(f.w).isi[u]||[]).join())){toast('Belum ada yang diubah.');return}
  b.disabled=true;try{await call('api_jadwal',S.auth,{w:f.w,isi:f.isi,kirim:!!k,note:f.note});S.jf=null;toast(sent?'Revisi jadwal tersimpan.':k?'Jadwal terkirim ke karyawan.':'Draf tersimpan.');await load()}catch(e){b.disabled=false;throw e}
}
$('#app').addEventListener('change',e=>{
  const t=e.target,f=S.jf;if(!f)return;
  if(t.id==='jdNote'){f.note=t.value;f.dirty=true;return}
  if(t.dataset.ju&&t.value==='SD'){openSp1(t.dataset.ju,+t.dataset.ji);return}
  if(t.dataset.ju&&spHr([f.isi[t.dataset.ju][t.dataset.ji],t.value]).length){f.isi[t.dataset.ju][t.dataset.ji]=t.value;f.dirty=true;render();return}
  if(t.dataset.ju){f.isi[t.dataset.ju][t.dataset.ji]=t.value;f.dirty=true;$(`[data-jsum="${t.dataset.ju}"]`).textContent=jdSum(f.isi[t.dataset.ju]);return}
  if(t.dataset.jall&&t.value){const u=t.dataset.jall;f.isi[u]=f.isi[u].map(v=>spHr([v]).length?v:t.value);f.dirty=true;render()}
});
$('#dlg').addEventListener('click',async e=>{
  const b=e.target.closest('[data-j]');if(!b)return;const a=b.dataset.j,id=b.dataset.id;if(a==='close'){closeG();return}
  if(a==='spall'){const l=[...document.querySelectorAll('[data-spu]')],on=l.some(x=>!x.checked);l.forEach(x=>x.checked=on);return}
  if(a==='spok'){
    const m=lbTv('sm'),z=lbTv('sz'),o=$('#spO').value,i=+b.dataset.i;if(!m||!z){toast('Isi jam mulai dan jam selesai dulu.');return}if(z<=m){toast('Jam selesai harus sesudah jam mulai.');return}if(!o){toast('Pilih outlet dulu.');return}
    const k='SD'+(m+'-'+z).replace(/:/g,''),f=jdForm(b.dataset.w),l=[...document.querySelectorAll('[data-spu]:checked')].map(x=>x.dataset.spu);
    f.isi[id][i]=k+'|'+o;for(const u of l)f.isi[u][i]=k+'|'+((f.isi[u][i]||'').split('|')[1]||o);
    f.dirty=true;closeG();toast(`Special day ${shJam(k)} WIB dipakai untuk ${l.length+1} karyawan. Jangan lupa ${(jdW(f.w)||{}).at?'simpan revisi':'kirim jadwalnya'}.`);return
  }
  const n=$('#jdN').value.trim();let fn='api_jadwalCek',arg={id,ok:a==='acc',note:n},ok=a==='acc'?'Di-ACC, jadwal sudah berubah.':'Permintaan ditolak.';
  if(a==='ask'){const v=$('#jdV').value;if(!v){toast('Pilih jadwal yang diminta.');return}if(v===jdOf(S.me,id)){toast('Jadwalmu hari itu memang sudah begitu.');return}if(n.length<5){toast('Tulis alasannya.');return}fn='api_jadwalMinta';arg={d:id,v,why:n};ok='Permintaan terkirim ke Manajer.'}
  else if(a==='no'&&n.length<5){toast('Tulis alasan penolakannya.');return}
  b.disabled=true;try{await call(fn,S.auth,arg);toast(ok);const r=S.jd.req.find(x=>x.id===id);if(a==='acc'&&r&&S.jf&&S.jf.w===monC(r.date)&&S.jf.isi[r.uid])S.jf.isi[r.uid][HR.indexOf(hari(r.date))]=r.b;closeG();await load()}catch(x){toast(msg(x));b.disabled=false}
});

// ---- izin, cuti, sakit, hari pengganti, surat peringatan ----
const IZ0={cfg:{jenis:[],salah:[],cuti:12,masa:12,mundur:7,telat:3,sp:6},kuota:{},rows:[],sp:[]};
const SPN={lisan:'Teguran lisan',sp1:'Surat Peringatan 1',sp2:'Surat Peringatan 2',sp3:'Surat Peringatan 3'},SPS={lisan:'Teguran lisan',sp1:'SP 1',sp2:'SP 2',sp3:'SP 3',tidak:'Tidak diberi surat'};
const izJ=k=>S.iz.cfg.jenis.find(j=>j.k===k)||{k,n:k,g:''},izTgl=r=>fdate(r.s)+(r.e!==r.s?' – '+fdate(r.e):'');
const izWait=()=>{const ids=staffIds();return S.iz.rows.filter(r=>!r.st&&ids.includes(r.uid)).sort((a,b)=>a.s<b.s?-1:1)};
const izOn=(uid,d)=>S.iz.rows.find(r=>r.uid===uid&&r.st==='acc'&&r.k!=='ganti'&&r.s<=d&&r.e>=d);
const izLbl=r=>({cuti:'Cuti',sakit:'Sakit',izin:'Izin'})[izJ(r.k).g]||'Izin';
const izTag=(uid,d)=>{const r=izOn(uid,d);return r?`<span class="chip c-wait">${izLbl(r)}</span>`:''};
const spOn=uid=>S.iz.sp.filter(r=>r.uid===uid&&r.k!=='lisan'&&!r.off&&r.until>=tdy()&&r.d<=tdy()).sort((a,b)=>a.k<b.k?1:-1)[0];
const spAda=uid=>spOn(uid)||S.iz.sp.filter(r=>r.uid===uid&&r.k==='lisan'&&!r.off&&r.until>=tdy()&&r.d<=tdy()).sort((a,b)=>a.d<b.d?1:-1)[0];
// Level berikutnya kalau melanggar lagi, '' kalau SP 3 masih berlaku
const spNaik=a=>!a?'':a.k==='lisan'?'sp1':a.k==='sp3'?'':'sp'+(+a.k.slice(2)+1);
const spNew=()=>S.iz.sp.filter(r=>r.uid===S.me&&!r.read&&!r.off);
const izChip=r=>r.st==='acc'?'<span class="chip c-ok">Di-ACC</span>':r.st==='tolak'?'<span class="chip c-bad">Ditolak</span>':r.st==='batal'?'<span class="chip c-none">Dibatalkan Manajer</span>':'<span class="chip c-wait">Menunggu Manajer</span>';
const spChip=r=>r.off?'<span class="chip c-none">Dicabut</span>':r.k==='lisan'&&!r.until?'<span class="chip c-wait">Catatan</span>':r.until<tdy()?'<span class="chip c-none">Sudah habis</span>':'<span class="chip c-bad">Berlaku</span>';
// Jadwal masuk yang sudah lewat, tanpa absen dan tanpa pengajuan
function alpa(uid,m){const o=[];for(let d=m+'-01';d.slice(0,7)===m&&d<tdy();d=addDays(d,1)){const v=jdOf(uid,d);if(v&&v!=='L'&&!absOn(uid,d)&&!S.iz.rows.some(r=>r.uid===uid&&(r.st==='acc'||!r.st)&&r.k!=='ganti'&&r.s<=d&&r.e>=d))o.push(d)}return o}
function izSum(uid){
  const y=tdy().slice(0,4),m=tdy().slice(0,7),a=S.iz.rows.filter(r=>r.uid===uid&&r.st==='acc'&&r.s.slice(0,4)===y),n=f=>a.filter(f).reduce((s,r)=>s+r.n,0),g=x=>r=>izJ(r.k).g===x;
  return{izin:n(g('izin')),sakit:n(g('sakit')),kali:a.filter(g('sakit')).length,tanpa:a.filter(r=>r.k==='sakit'&&!r.srt).length,ganti:a.filter(g('ganti')).length,tel:absSum(uid,m),alpa:alpa(uid,m),sp:spOn(uid),q:S.iz.kuota[uid]||{st:'kosong'}};
}
const izSisa=q=>q.st==='ok'?q.sisa+' hari':'Belum ada';
const izKet=q=>q.st==='kosong'?'Tanggal mulai kerja belum diisi Manajer.':q.st==='belum'?`Kuota ${S.iz.cfg.cuti} hari terbuka ${fdate(q.from)}.`:`Kuota ${S.iz.cfg.cuti} hari untuk ${fdate(q.s)} – ${fdate(q.e)}. Dipakai ${q.acc} hari${q.wait?`, menunggu ACC ${q.wait} hari`:''}.`;
const izTabs=()=>`<div class="acts" style="margin-bottom:18px">${[['d','Pengajuan'],['p','Peringatan'],['a','Aturan']].map(([k,l])=>`<button data-act="iztab" data-k="${k}" ${S.izt===k?'class="pri" aria-current="true"':''}>${l}</button>`).join('')}</div>`;
function izTable(rows,who){
  return `<div class="scroll"><table class="stack"><thead><tr>${who?'<th>Nama</th>':''}<th>Jenis</th><th>Tanggal</th><th>Alasan</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(r=>{const j=izJ(r.k),su=r.srt?`<button data-act="izfoto" data-id="${esc(r.id)}">Lihat surat</button>`:!who&&j.surat&&r.st!=='tolak'&&r.st!=='batal'?`<button data-act="izsurat" data-id="${esc(r.id)}">Kirim surat dokter</button>`:'';return `<tr>${who?`<td><b>${esc(nm(r.uid))}</b></td>`:''}<td>${esc(j.n)}</td><td>${izTgl(r)}<div class="small muted">${r.k==='ganti'?`masuk pengganti ${fdate(r.g)}`:r.n+' hari'}</div></td><td>${esc(r.why)||'–'}${j.surat&&!r.srt?'<div class="small muted">Surat dokter belum ada</div>':''}</td><td>${izChip(r)}${r.note?`<div class="small">${esc(r.note)}</div>`:''}</td><td><div class="acts izb">${su}${S.mgr&&!r.st?`<button class="acc" data-act="izcek" data-id="${esc(r.id)}">Cek</button>`:S.mgr&&r.st==='acc'?`<button data-act="izcek" data-id="${esc(r.id)}">Batalkan</button>`:''}${!who&&!r.st?`<button data-act="izdel" data-id="${esc(r.id)}" data-lbl="Hapus">Hapus</button>`:''}</div></td></tr>`}).join('')}</tbody></table></div>`;
}
function spTable(rows,who){
  return `<div class="scroll"><table class="stack"><thead><tr>${who?'<th>Nama</th>':''}<th>Jenis</th><th>Tanggal</th><th>Pelanggaran</th><th>Berlaku sampai</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(r=>{const td=r.k==='tidak',i=spTtdInfo(r);return `<tr>${who?`<td><b>${esc(nm(r.uid))}</b></td>`:''}<td><b>${SPS[r.k]}</b><div class="small muted">${esc(r.no)}</div></td><td>${fdate(r.d)}${who&&spTelatBeri(r)?`<div class="small muted">Diberikan lewat ${S.iz.cfg.beri} hari kerja</div>`:''}</td><td>${esc(r.jenis)}${td?`<div class="small muted">Alasan: ${esc(r.urai)}</div>`:''}</td><td>${r.until?fdate(r.until):'–'}</td><td>${td?`<div class="small muted">Diputuskan ${esc(r.by)}</div>`:`${spChip(r)}<div class="small muted">${r.read?'Sudah dibaca':'Belum dibaca'}</div>${i?`<div class="small">${i}</div>`:''}${who&&spBelumLamp(r)?`<div class="small">${spLampInfo(r)}</div>`:''}`}</td><td>${td?'':`<button data-act="spbuka" data-id="${esc(r.id)}">Buka</button>${r.lamp?` <button data-act="spfoto" data-id="${esc(r.id)}">Lihat lampiran</button>`:''}`}</td></tr>`}).join('')}</tbody></table></div>`;
}
// Batas waktu saran toko, dihitung dalam hari kerja Senin sampai Sabtu
function hk(d,n){while(n>0){d=addDays(d,1);if(parseYmd(d).getDay())n--}return d}
const spIsSP=r=>/^sp\d$/.test(r.k),spTtdBatas=r=>hk(r.at.slice(0,10),S.iz.cfg.ttd||3),spBelumTtd=r=>spIsSP(r)&&!r.off&&!r.ttd&&r.until>=tdy();
const spTelatBeri=r=>r.kej&&spIsSP(r)&&hk(r.kej,S.iz.cfg.beri)<r.at.slice(0,10);
const spBelumLamp=r=>spIsSP(r)&&!r.off&&r.ttd==='ttd'&&!r.lamp,spLampBatas=r=>hk(r.tt,S.iz.cfg.lampir||1);
function spLampInfo(r){const b=spLampBatas(r);return b<tdy()?`<b>Surat belum dilampirkan, lewat batas ${fdate(b)}</b>`:`Lampirkan surat paling lambat ${fdate(b)}`}
function spTtdInfo(r){if(!spIsSP(r)||r.off)return'';if(r.ttd==='ttd')return `Ditandatangani ${fdate(r.tt)}`;if(r.ttd)return `Menolak tanda tangan ${fdate(r.tt)}, saksi ${esc(r.saksi)}`;if(!spBelumTtd(r))return'Belum ditandatangani';const b=spTtdBatas(r);return b<tdy()?`<b>Tanda tangan lewat batas ${fdate(b)}</b>`:`Tanda tangan paling lambat ${fdate(b)}`}
function spIngat(){
  const ids=staffIds(),t=tdy(),s=spSaran().filter(x=>x.k),b=S.iz.sp.filter(r=>ids.includes(r.uid)&&spBelumTtd(r)),f=S.iz.sp.filter(r=>ids.includes(r.uid)&&spBelumLamp(r));
  return{s:s.length,b:b.length,f:f.length,n:s.length+b.length+f.length,late:s.filter(x=>x.due<t).length+b.filter(r=>spTtdBatas(r)<t).length+f.filter(r=>spLampBatas(r)<t).length};
}
function spAlert(){
  if(S.view!=='mgr'||S.detail||(S.tab==='izin'&&S.izt==='p'))return'';const x=spIngat();if(!x.n)return'';
  return `<div class="note jdrem${x.late?' late':''}" role="status"><b>Surat peringatan:</b> ${[x.s&&x.s+' pelanggaran perlu diputuskan',x.b&&x.b+' surat menunggu tanda tangan',x.f&&x.f+' surat bertanda tangan belum dilampirkan'].filter(Boolean).join(', ')}.${x.late?` <b>${x.late} lewat batas waktu.</b>`:''} <button class="lnk" data-act="iztab" data-k="p">Lihat</button></div>`;
}
const izNote=()=>{const n=spNew().length;return n?`<div class="note"><b>Ada ${n} surat atau teguran yang perlu kamu baca.</b> <button class="lnk" data-act="iztab" data-k="p">Buka</button></div>`:''};
function vIzin(){
  const boss=S.view==='mgr',back=boss?'':'<p><button class="lnk" data-act="go" data-to="home">← Menu</button></p>';
  return back+`<h2>Izin, cuti, dan peringatan</h2>`+izTabs()+(S.izt==='a'?izAturan():boss?(S.izt==='p'?spBoss():izBoss()):S.izt==='p'?spMine():izMine());
}
function izMine(){
  const x=izSum(S.me),rows=S.iz.rows.slice().sort((a,b)=>a.at<b.at?1:-1);
  return `<section class="sec">${tiles([['Sisa cuti tahunan',izSisa(x.q)],['Izin tahun ini',x.izin+' hari'],['Sakit tahun ini',x.sakit+' hari'],['Hari pengganti tahun ini',x.ganti+' kali'],['Terlambat bulan ini',x.tel.l+' kali'],['Tanpa keterangan bulan ini',x.alpa.length+' hari']])}<p class="small muted">${izKet(x.q)}</p><p><button class="acc" data-act="iznew">Ajukan izin, cuti, atau sakit</button></p></section><section class="sec"><h2>Pengajuan saya</h2>${rows.length?izTable(rows):'<div class="empty">Belum ada pengajuan.</div>'}</section>`;
}
function spMine(){const a=S.iz.sp.slice().sort((x,y)=>x.at<y.at?1:-1);return `<section class="sec"><h2>Teguran dan surat peringatan saya</h2>${a.length?spTable(a):'<div class="empty">Tidak ada teguran atau surat peringatan.</div>'}</section>`}
function izBoss(){
  const ids=staffIds(),t=tdy(),w=izWait(),wk=new Set(w.map(r=>r.id)),out=ids.filter(u=>izOn(u,t)),old=S.iz.rows.filter(r=>ids.includes(r.uid)&&!wk.has(r.id)).sort((a,b)=>a.s<b.s?1:-1).slice(0,40),sm=ids.map(u=>({u,x:izSum(u)}));
  let h=`<section class="sec">${tiles([['Menunggu ACC',w.length],['Izin, cuti, atau sakit hari ini',out.length],['Hari sakit tahun ini',sm.reduce((s,r)=>s+r.x.sakit,0)],['Hari izin tahun ini',sm.reduce((s,r)=>s+r.x.izin,0)]])}${out.length?`<p><b>Hari ini tidak masuk:</b> ${out.map(u=>esc(nm(u))+' ('+izLbl(izOn(u,t)).toLowerCase()+')').join(', ')}</p>`:''}${S.mgr?'<p><button data-act="iznew">Catat untuk karyawan</button></p>':''}</section>`;
  if(w.length)h+=`<section class="sec"><h2>Menunggu ACC <span class="badge">${w.length}</span></h2>${izTable(w,1)}</section>`;
  h+=`<section class="sec"><h2>Kuota cuti dan rekap ${t.slice(0,4)}</h2>${ids.length?`<div class="scroll"><table class="stack"><thead><tr><th>Nama</th><th>Sisa cuti</th><th>Izin</th><th>Sakit</th><th>Hari pengganti</th><th>Terlambat bulan ini</th><th>Tanpa keterangan bulan ini</th><th>SP berlaku</th></tr></thead><tbody>${sm.map(({u,x})=>`<tr><td><b>${esc(nm(u))}</b></td><td><b>${izSisa(x.q)}</b><div class="small muted">${izKet(x.q)}</div></td><td>${x.izin} hari</td><td>${x.sakit} hari, ${x.kali} kali${x.tanpa?`<div class="small muted">${x.tanpa} tanpa surat dokter</div>`:''}</td><td>${x.ganti} kali</td><td>${x.tel.l} kali${x.tel.mnt?`<div class="small muted">${lama(x.tel.mnt).trim()}</div>`:''}</td><td>${x.alpa.length?`<b>${x.alpa.length} hari</b><div class="small muted">${x.alpa.map(d=>+d.slice(8)).join(', ')} ${BLN[+t.slice(5,7)-1]}</div>`:'0 hari'}</td><td>${x.sp?`<span class="chip c-bad">${SPS[x.sp.k]}</span>`:'–'}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Belum ada karyawan.</div>'}</section>`;
  return h+`<section class="sec"><h2>Riwayat pengajuan</h2>${old.length?izTable(old,1):'<div class="empty">Belum ada pengajuan yang dijawab.</div>'}</section>`;
}
// Saran saja, keputusan di Manajer. Hilang kalau bulan ini sudah ditegur untuk hal yang sama
function spSaran(){
  const m=tdy().slice(0,7),o=[];
  for(const u of staffIds()){
    const a=spAda(u),mulai=j=>{const t=S.iz.sp.filter(r=>r.uid===u&&!r.off&&r.jenis===S.iz.cfg.salah[j]).map(r=>r.d).concat(a?[a.d]:[]).sort().pop(),n=t?addDays(t,1):'';return a?n:n>m+'-01'?n:m+'-01'};
    const add=(j,awal,d,t)=>o.push({u,j,d,due:hk(d,S.iz.cfg.beri||7),k:a?spNaik(a):awal,t:t+(a?` Terjadi saat ${SPS[a.k]} masih berlaku.`:'')});
    let f=mulai(1),al=[];for(let q=f.slice(0,7);q<=m;q=addDays(q+'-28',7).slice(0,7))al=al.concat(alpa(u,q).filter(d=>d>=f));
    if(al.length)add(1,'sp1',al[0],`Tidak masuk tanpa keterangan ${al.length} hari: ${al.map(fdate).join(', ')}.`);
    f=mulai(0);const l=S.abs.rows.filter(r=>r.uid===u&&r.date>=f&&telat(r)).sort((x,y)=>x.date<y.date?-1:1);
    if(l.length>=S.iz.cfg.telat)add(0,'lisan',l[S.iz.cfg.telat-1].date,`Terlambat ${l.length} kali sejak ${fdate(f)}, total ${lama(l.reduce((s,r)=>s+telat(r),0)).trim()}.`);
  }
  return o;
}
function spBoss(){
  const ids=staffIds(),a=S.iz.sp.filter(r=>ids.includes(r.uid)).sort((x,y)=>x.at<y.at?1:-1),sr=spSaran();
  return `<section class="sec">${tiles([['Karyawan dengan SP berlaku',ids.filter(spOn).length],['Teguran lisan tahun ini',a.filter(r=>r.k==='lisan'&&!r.off&&r.d.slice(0,4)===tdy().slice(0,4)).length],['Belum dibaca',a.filter(r=>r.k!=='tidak'&&!r.read&&!r.off).length],['Menunggu tanda tangan',a.filter(spBelumTtd).length]])}${S.mgr?'<p><button class="acc" data-act="spnew">Buat teguran atau surat peringatan</button></p>':''}</section>${sr.length?`<section class="sec"><h2>Perlu diperhatikan</h2><p class="small muted">Dari data absensi dan jadwal. Tanyakan dulu ke karyawannya sebelum memberi sanksi.</p>${sr.map((x,i)=>`<div class="note"><b>${esc(nm(x.u))}.</b> ${esc(x.t)} Saran: ${x.k?SPS[x.k]:'rundingkan dengan karyawan dan Owner'}.${x.k?(x.due<tdy()?` <b>Lewat batas ${fdate(x.due)}.</b>`:` Putuskan paling lambat ${fdate(x.due)}.`):''}${S.mgr?`<div style="margin-top:6px">${x.k?`<button class="lnk" data-act="spnew" data-i="${i}">Buat surat</button> `:''}<button class="lnk" data-act="sptidak" data-i="${i}">${x.k?'Tidak perlu surat':'Catat hasil rundingan'}</button></div>`:''}</div>`).join('')}</section>`:''}<section class="sec"><h2>Daftar teguran dan surat peringatan</h2>${a.length?spTable(a,1):'<div class="empty">Belum ada teguran atau surat peringatan.</div>'}</section>`;
}
function izAturan(){
  const c=S.iz.cfg,j=k=>izJ(k).max,sec=(t,l)=>`<section class="sec"><h2>${t}</h2><ul>${l.map(x=>`<li style="margin-bottom:6px">${x}</li>`).join('')}</ul></section>`;
  return `<p class="muted">Diringkas dari UU 27/2026 tentang Pelindungan Ketenagakerjaan, berlaku sejak 28 Oktober 2026 dan menggantikan UU 13/2003. <a href="https://peraturan.bpk.go.id/Details/359755/uu-no-27-tahun-2026-pelindungan-ketenagakerjaan" target="_blank" rel="noopener">Baca naskah lengkapnya</a>.</p>`+
  sec('1. Cuti tahunan',[`Paling sedikit ${c.cuti} hari kerja setelah bekerja ${c.masa} bulan terus-menerus, dan upah tetap dibayar penuh (Pasal 118 dan 123).`,'Cuti bersama tidak mengurangi cuti tahunan (Pasal 118).','Di aplikasi ini, kuota dihitung per tahun masa kerja sejak tanggal mulai kerja. Hari libur di jadwal tidak memotong kuota. Sisa kuota tidak otomatis pindah ke tahun berikutnya.'])+
  sec('2. Sakit',['Karyawan yang sakit menurut keterangan dokter tetap dibayar (Pasal 149).','Kalau sakitnya panjang: 4 bulan pertama 100% upah, 4 bulan kedua 75%, 4 bulan ketiga 50%, dan bulan berikutnya 25%.',`Perempuan yang sakit saat haid tidak wajib bekerja, paling lama ${j('haid')} hari, dan tetap dibayar (Pasal 120 dan 149).`,`Surat dokter bisa difoto saat mengajukan atau dikirim menyusul. Pengajuan paling lambat ${c.mundur} hari sesudah hari sakit.`])+
  `<section class="sec"><h2>3. Izin yang tetap dibayar</h2><div class="scroll"><table class="stack"><thead><tr><th>Keperluan</th><th>Lama</th></tr></thead><tbody>${[['Menikah','3 hari'],['Menikahkan, mengkhitankan, atau membaptiskan anak','2 hari'],['Istri melahirkan atau keguguran','2 hari. Saat melahirkan bisa ditambah paling lama 3 hari'],['Suami/istri, orang tua/mertua, anak, atau menantu meninggal','2 hari'],['Anggota keluarga serumah meninggal','1 hari'],['Melahirkan','Paling singkat 3 bulan. Bisa ditambah paling lama 3 bulan dengan surat dokter: bulan ke-4 dibayar penuh, bulan ke-5 dan ke-6 75%'],['Keguguran','1,5 bulan, atau sesuai surat dokter atau bidan']].map(x=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td></tr>`).join('')}</tbody></table></div><p class="small muted">Pasal 121, 123, 124, dan 149. Izin keperluan lain boleh diajukan, tetapi hari itu tidak dibayar kecuali disepakati (Pasal 149). Pilihan lainnya memakai cuti tahunan atau hari pengganti.</p></section>`+
  sec('4. Hari pengganti',['Dipakai untuk menukar hari libur: libur di hari kerja, lalu masuk di hari liburmu.','Ini aturan toko, bukan aturan pemerintah. Jarak kedua hari paling jauh 30 hari dan harus di-ACC Manajer.','Kalau di-ACC, jadwal shift yang sudah dikirim langsung ikut berubah.'])+
  sec('5. Terlambat dan tidak masuk',[`Terlambat dihitung kalau absen lebih dari ${S.abs.cfg.tol} menit setelah jam mulai shift. Batas menit ini aturan toko.`,`Terlambat ${c.telat} kali dalam sebulan akan muncul di daftar perhatian Manajer.`,'Hari yang tidak masuk tanpa keterangan tidak dibayar (Pasal 149).','Tidak masuk 5 hari kerja berturut-turut tanpa keterangan tertulis, dan sudah dipanggil 2 kali secara tertulis, bisa menjadi alasan pemutusan hubungan kerja (Pasal 231).','Denda hanya boleh kalau diatur dalam perjanjian kerja atau peraturan perusahaan. Aplikasi ini tidak memotong gaji karena terlambat.','Izin keperluan lain dan hari tidak masuk tanpa keterangan tidak dibayar: gaji pokok dikurangi 1/30 per hari. Manajer memeriksanya sebelum slip gaji difinalkan.'])+
  sec('6. Teguran lisan',['Tidak diatur di undang-undang. Ini langkah pembinaan sebelum surat peringatan, dan dicatat supaya jelas.',`Teguran lisan tidak dihitung sebagai SP. Masa perbaikannya ${c.tl} bulan. Kalau melanggar lagi dalam masa itu, naik ke SP 1.`,'Kalau masa itu lewat tanpa pelanggaran, mulai lagi dari teguran lisan.'])+
  sec('7. Surat peringatan (SP)',[`SP diberikan berurutan: SP 1, SP 2, lalu SP 3. Manajer memilih masa berlakunya sesuai pelanggaran, paling lama ${c.sp} bulan, kecuali perjanjian kerja atau peraturan perusahaan mengatur lain (Pasal 231).`,`Batas waktu di toko ini, bukan aturan pemerintah: surat diberikan paling lambat ${c.beri} hari kerja setelah pelanggaran diketahui, dan ditandatangani paling lambat ${c.ttd} hari kerja setelah diberikan. Hari kerja dihitung Senin sampai Sabtu.`,'Surat yang sudah ditandatangani wajib difoto dan dilampirkan Manajer paling lambat '+c.lampir+' hari kerja setelah ditandatangani. Ini batas dari toko. Lampirannya hanya bisa dibuka Manajer dan Owner.',`Selama SP berlaku, insentif target harian, bulanan, dan express dikurangi: SP 1 ${c.pot.sp1}%, SP 2 ${c.pot.sp2}%, SP 3 ditiadakan. Gaji pokok, tunjangan, dan upah lembur tidak dipotong. Ini aturan toko, jadi perlu ditulis dalam perjanjian kerja atau peraturan perusahaan.`,'Kalau karyawan menolak tanda tangan, penolakannya dicatat bersama nama satu saksi.','SP berikutnya hanya untuk pelanggaran baru saat SP sebelumnya masih berlaku. Kalau sudah habis, mulai lagi dari awal.',`Patokan masa berlaku di toko ini: ${c.salah.map((s,i)=>s.toLowerCase().replace('sop','SOP')+' '+c.lama[i]+' bulan').join(', ')}.`,'Pelanggaran yang diberi SP harus diatur dalam perjanjian kerja atau peraturan perusahaan.','Melanggar lagi saat SP 3 masih berlaku bisa menjadi alasan pemutusan hubungan kerja, tetapi harus dirundingkan dulu dan tidak otomatis.','Karyawan berhak menulis tanggapan. Menekan "Saya sudah membaca" berarti menerima surat, bukan berarti setuju dengan isinya.'])+
  '<p class="small muted">Ringkasan ini untuk memudahkan, bukan nasihat hukum. Untuk kasus pemutusan hubungan kerja, tanyakan ke Dinas Tenaga Kerja.</p>';
}
let Zf='';
const izD=(id,l,v,a='')=>`<div><label class="f" for="${id}">${l}</label><input id="${id}" type="date" value="${v}" ${a}></div>`;
function izSync(){
  const k=$('#zK').value,j=izJ(k),q=S.iz.kuota[$('#zU')?$('#zU').value:S.me],g=k==='ganti';
  $('#zEw').hidden=g;$('#zGw').hidden=!g;$('#zFw').hidden=!j.surat;$('#zSl').textContent=g?'Hari yang diminta libur':'Mulai tanggal';
  $('#zT').textContent=!k?'':k==='cuti'?(q?`Sisa cuti ${izSisa(q)}. ${izKet(q)}`:'Pilih karyawan untuk melihat kuota.'):g?'Pilih hari masuk pengganti dari hari libur di jadwal.':j.tb?'Hari izin ini tidak dibayar. Pilihan lain: cuti tahunan atau hari pengganti.':k==='sakit'?'Lampirkan foto surat dokter, atau kirim menyusul.':`Paling lama ${j.max} hari${j.kal?' kalender':''}, upah tetap dibayar.${k==='istri'?' Lebih dari 2 hari hanya untuk istri melahirkan.':''}`;
}
function openIzin(){
  Zf='';const t=tdy(),m=S.mgr;
  openDlg(`<div class="ghd"><h2 style="margin:0">${m?'Catat izin karyawan':'Ajukan izin, cuti, atau sakit'}</h2><button data-z="close">Tutup</button></div>${m?`<p class="small muted">Untuk karyawan yang mengabari langsung, atau cuti yang sudah dipakai sebelum ada menu ini. Langsung tercatat sebagai di-ACC.</p><label class="f" for="zU">Karyawan</label><select id="zU"><option value="">Pilih karyawan</option>${staffIds().map(u=>`<option value="${esc(u)}">${esc(nm(u))}</option>`).join('')}</select>`:''}<label class="f" for="zK" style="margin-top:14px">Jenis</label><select id="zK"><option value="">Pilih jenis</option>${S.iz.cfg.jenis.map(j=>`<option value="${j.k}">${esc(j.n)}</option>`).join('')}</select><p id="zT" class="small muted" style="min-height:1.5em"></p><div class="row"><div><label class="f" for="zS" id="zSl">Mulai tanggal</label><input id="zS" type="date" value="${t}"></div><div id="zEw"><label class="f" for="zE">Sampai tanggal</label><input id="zE" type="date" value="${t}"></div><div id="zGw" hidden><label class="f" for="zG">Hari masuk pengganti</label><input id="zG" type="date"></div></div><label class="f" for="zN" style="margin-top:14px">Alasan</label><textarea id="zN" maxlength="300"></textarea><div id="zFw" hidden style="margin-top:14px"><button data-z="foto">Foto surat dokter</button> <span id="zFt" class="small muted">Belum ada foto</span></div><input id="zF" type="file" accept="image/*" hidden><div class="gfoot"><button class="pri" data-z="send">${m?'Simpan':'Kirim ke Manajer'}</button></div>`);izSync();
}
function openIzCek(r){
  if(!r)return;const j=izJ(r.k),ot=staffIds().filter(u=>u!==r.uid&&S.iz.rows.some(x=>x.uid===u&&x.st==='acc'&&x.k!=='ganti'&&x.s<=r.e&&x.e>=r.s)),ac=r.st==='acc',q=S.iz.kuota[r.uid];
  openDlg(`<div class="ghd"><h2 style="margin:0">${ac?'Batalkan ':''}${esc(nm(r.uid))}</h2><button data-z="close">Tutup</button></div><p><b>${esc(j.n)}</b><br>${izTgl(r)}${r.k==='ganti'?`, masuk pengganti ${fdate(r.g)}`:` (${r.n} hari)`}</p><p><b>Alasan:</b> ${esc(r.why)||'–'}</p>${r.k==='cuti'&&q?`<p class="small muted">Sisa cuti ${izSisa(q)}. ${izKet(q)}</p>`:''}${j.surat?`<p>${r.srt?'Surat dokter sudah dikirim.':'<b>Surat dokter belum ada.</b> Minta karyawan mengirimnya.'}</p>`:''}${ot.length?`<p><b>Juga tidak masuk di tanggal itu:</b> ${ot.map(u=>esc(nm(u))).join(', ')}</p>`:''}${!ac&&j.k!=='cuti'&&j.k!=='lain'&&j.k!=='ganti'?'<p class="small muted">Ini hak karyawan menurut undang-undang. Tolak hanya kalau datanya tidak benar.</p>':''}<label class="f" for="zN">${ac?'Alasan dibatalkan':'Catatan (wajib kalau ditolak)'}</label><textarea id="zN" maxlength="300"></textarea>${r.k==='ganti'?`<p class="small muted">${ac?'Jadwal tidak kembali otomatis. Ubah lagi di tab Jadwal kalau perlu.':'Kalau di-ACC, jadwal yang sudah dikirim langsung berubah.'}</p>`:''}<div class="gfoot"><button data-z="no" data-id="${esc(r.id)}">${ac?'Batalkan ACC':'Tolak'}</button>${ac?'':`<button class="pri" data-z="acc" data-id="${esc(r.id)}">ACC</button>`}</div>`);
}
function openSpNew(x){
  const c=S.iz.cfg,t=tdy();
  openDlg(`<div class="ghd"><h2 style="margin:0">Teguran atau surat peringatan</h2><button data-z="close">Tutup</button></div><div class="row" style="margin-top:14px"><div><label class="f" for="zU">Karyawan</label><select id="zU"><option value="">Pilih karyawan</option>${staffIds().map(u=>`<option value="${esc(u)}" ${x&&x.u===u?'selected':''}>${esc(nm(u))}</option>`).join('')}</select></div><div><label class="f" for="zP">Jenis</label><select id="zP">${Object.keys(SPN).map(k=>`<option value="${k}" ${x&&x.k===k?'selected':''}>${SPN[k]}</option>`).join('')}</select></div></div><p id="zI" class="small muted" style="min-height:1.5em"></p><div style="margin-bottom:14px"><label class="f" for="zL">Masa berlaku</label><select id="zL">${Array.from({length:c.sp},(_,i)=>`<option value="${i+1}">${i+1} bulan</option>`).join('')}</select><p id="zLi" class="small muted" style="margin:6px 0 0"></p></div><div class="row">${izD('zW','Pelanggaran diketahui',x?x.d:t,`max="${t}"`)}${izD('zS','Tanggal surat',t,`max="${t}" min="${addDays(t,-60)}"`)}</div><p class="small muted">Minta penjelasan karyawan dulu. Sebaiknya surat diberikan paling lambat ${c.beri} hari kerja setelah pelanggaran diketahui, dan ditandatangani paling lambat ${c.ttd} hari kerja sesudahnya.</p><div class="row"><div><label class="f" for="zJ">Pelanggaran</label><select id="zJ"><option value="">Pilih pelanggaran</option>${c.salah.map((s,i)=>`<option ${x&&x.j===i?'selected':''}>${esc(s)}</option>`).join('')}</select></div></div><label class="f" for="zN" style="margin-top:14px">Uraian kejadian</label><textarea id="zN" maxlength="1000" placeholder="Kapan, di mana, dan apa yang terjadi">${x?esc(x.t):''}</textarea><label class="f" for="zH" style="margin-top:14px">Perbaikan yang diminta</label><textarea id="zH" maxlength="500"></textarea><p class="small muted">Karyawan langsung bisa membacanya. Surat tidak bisa diubah, hanya bisa dicabut dengan alasan.</p><div class="gfoot"><button class="pri" data-z="sp">Simpan dan kirim</button></div>`);spInfo();spLama();
}
function spInfo(){const u=$('#zU').value,a=u&&spAda(u);$('#zI').textContent=!u?'':a?`${SPS[a.k]} masih berlaku sampai ${fdate(a.until)}. ${a.k==='sp3'?'Langkah berikutnya harus dirundingkan, bukan lewat SP baru.':'Pelanggaran baru naik ke '+SPS[spNaik(a)]+'.'}`:'Belum ada teguran atau SP yang berlaku. Mulai dari teguran lisan, atau SP 1 kalau pelanggarannya berat.'}
// Patokan masa berlaku, masih bisa diganti Manajer
function spLama(){const c=S.iz.cfg,i=c.salah.indexOf($('#zJ').value),ls=$('#zP').value==='lisan',n=ls?c.tl:c.lama[i]||2;$('#zL').value=n;$('#zLi').textContent=ls?`Patokan teguran lisan: ${n} bulan. Bisa diganti.`:i<0?'Terisi otomatis setelah memilih pelanggaran.':`Patokan untuk pelanggaran ini: ${n} bulan. Bisa diganti.`;if(!ls)$('#zLi').textContent+=` Selama ${SPS[$('#zP').value]} berlaku, ${potPct(+$('#zP').value.slice(2))===100?'insentif ditiadakan':`insentif dipotong ${potPct(+$('#zP').value.slice(2))}%`}.`}
// Isi surat resmi. SP 2 dan 3 menyebut SP sebelumnya yang masih berlaku
const fpjg=s=>{const d=parseYmd(String(s).slice(0,10));return d.getDate()+' '+BLNF[d.getMonth()]+' '+d.getFullYear()};
// Logo digambar ulang dari banner resmi
const LOGO='<svg role="img" aria-label="Logo Juragan Bilas" viewBox="0 0 788 438" fill-rule="evenodd"><path fill="#1b4a8c" d="M294 435c-11-3-16-5-20-11-3-5-3-6 4-8 7-2 7-1 11 2 7 7 21 6 26-2 2-2 2-2 2-10 0-9 0-9-3-5-3 4-8 6-16 7-18 2-34-21-29-41 1-2 1-4 1-5 2-7 8-16 15-19 12-6 22-3 30 7 1 1 1 1 4-4 2-3 5-5 9-5 6 0 6-4 5 38l0 36l-1 3c-4 12-23 20-38 17zM362 409c-11-3-16-9-16-20 0-13 8-18 32-21 2 0 5 0 6 0 7-1 6-10-1-14-6-2-12-1-17 4-1 2-3 4-3 4-1 0-7-2-11-2-3-1-3-2-2-5 11-20 50-19 55 2 1 4 0 50-1 51-3 3-12 0-13-5-1-2-3-1-5 1-8 6-15 8-24 5zM23 409c-10-2-16-7-20-16-2-8-1-9 7-9 7 0 8 0 9 4 4 9 15 11 20 4 3-3 3-3 4-39 0-35 0-34 3-34 5 0 11 5 13 11 1 4 1 55 0 60-4 15-18 22-36 19zM94 409c-9-2-15-8-17-17-1-5-1-49 0-50 1-1 13-1 14 0l1 1l0 20c0 18 1 20 2 23 3 13 19 12 25-1 1-2 1-3 1-22 0-24-1-22 8-22 9 0 8-4 8 34 0 36 1 33-4 33-5 0-9-3-11-7-1-2-2-2-3 0-5 7-15 10-24 8zM212 409c-19-5-21-31-2-37 4-2 18-4 21-4 9 0 11-9 3-14-5-3-12-1-18 4l-2 3l-3 0c-11-1-12-2-10-7 6-13 28-18 43-10 5 2 8 5 10 9 2 4 3 52 1 54-1 2-7 2-9 1-2-1-4-3-5-4-1-3-2-2-5 0-5 5-15 7-24 5zM153 408c-2-2-1-65 0-66 3-3 10 0 13 5 2 4 3 4 5 0 3-4 8-6 14-7 6 0 6 0 6 8 0 7 0 7-6 7-15 0-17 3-17 32 0 24 1 21-8 21-5 0-7 0-7 0zM422 408c-2-1-2-65 0-66 3-3 11 1 13 6 2 3 2 3 4 1 4-7 13-10 21-9 11 2 15 6 19 15l2 4l0 24c0 28 1 25-8 25-9 0-8 3-9-22l0-21l-1-3c-5-10-19-10-24 0-1 2-1 2-1 24-1 20-1 21-2 22-1 1-13 1-14 0zM228 397c6-1 11-6 11-13 1-6 0-7-4-6-1 1-4 1-6 2-14 1-20 8-13 15 3 3 6 3 12 2zM379 397c6-2 9-6 9-14 1-6 1-6-4-5-1 1-4 1-6 1-11 2-16 5-16 11 0 6 8 9 17 7zM308 393c12-6 12-32 0-37-13-7-24 5-22 23 2 12 12 19 22 14zM306 239c-1 0-2-3-3-5-1-2-2-4-3-5-1-3-4-13-6-22-3-10-3-32 0-42 3-13 5-19 9-28 12-24 30-42 55-53 6-3 17-6 18-6 1 0 2-1 4-1 11-4 41-4 53 0 1 0 2 1 3 1 2 0 13 4 21 8 22 11 36 25 51 52 7 12 7 11-2 18-4 2-10 6-14 9-12 8-12 9-14 6-1-1-9-14-9-15 0 0-5-9-8-12-16-21-39-30-65-26-25 3-42 16-55 40-1 4-3 7-4 8-1 1-3 5-5 8-2 3-4 6-5 8-7 10-15 32-16 42 0 2-1 4-2 7 0 2-1 4-1 5 0 4-1 5-2 3zM406 214c-1-1-3-2-4-3-2-1-2-2 0-4 1 0 3-1 4-2 2-2 2-2 4 0 1 1 2 2 4 2 2 1 2 3 0 4-1 1-3 2-4 3-2 1-2 1-4 0zM407 168c-1 0-1-1-2-2-2-3-8-7-12-8-4-1-3-3 1-4 4-1 10-6 12-9 1-3 2-3 4-1 4 5 7 8 14 10 3 2 3 3 0 4-5 1-9 4-12 7-4 4-4 4-5 3zM321 88c-1 0-4-9-4-10 0 0 0-2-1-3 0-2-1-5-2-7-1-3-2-6-3-8 0-1-1-4-2-7 0-2-1-5-2-7 0-1-1-3-1-4 0-1-1-2-1-3-1-1-2-4-2-6-1-3-2-6-3-7-3-12-4-14-2-18 5-10 20-8 22 3 4 22 34 22 40 1 2-7 6-10 12-10 6 0 12 5 13 10 0 5 7 13 14 15 12 3 25-6 25-16 1-12 21-12 23 0 3 11 13 18 25 16 9-2 13-6 16-16 3-8 11-12 18-7 6 3 7 8 2 22-2 6-2 9-4 13 0 3-1 6-2 8-1 2-2 5-2 7-1 2-2 6-2 8-1 2-2 6-3 8-1 2-2 6-2 8-4 12-4 12-8 9-1-2-5-4-8-6l-5-4l0-2c0-1 0-4 0-5 1-2 2-5 3-8 0-2 2-6 2-8 1-2 2-5 2-6l0-2l-3 0c-12 0-14 0-18-1-7-1-13-4-19-8-2-1-3-1-5 0-2 1-9 5-11 6-1 0-2 0-2 1-1 0-13 2-17 2-8 0-21-3-28-9-3-1-4-1-8 1-11 6-12 6-18 7-4 1-6 1-12 1-9-1-9-1-4 13 0 1 1 3 2 5 0 2 1 3 1 4 3 6 2 10-4 14-3 2-6 4-7 5-3 2-4 2-5 1z"/><path fill="#e94093" d="M673 408c-10-2-15-8-15-18-1-12 6-18 27-20 14-2 15-3 15-8 0-11-15-14-24-5l-3 3l-3 0c-1 0-4-1-5-1-5 0-5-1-3-4 10-18 43-18 51-1l2 4l0 24c0 28 0 26-5 26-4 0-6-2-8-5-2-3-3-3-6 0-5 5-14 7-23 5zM753 408c-11 0-19-5-22-13-2-4-2-4 5-5 3 0 5-1 6-1 0 0 1 1 4 3 6 7 12 8 19 5 9-5 7-14-4-16-2 0-4 0-5-1-2 0-4-1-6-1-15-2-23-14-17-26 8-16 41-16 49 0 3 5 3 6-5 6l-5 0l-3-2c-4-4-6-5-11-5-13 0-16 10-6 15 3 1 4 1 14 3 13 3 20 9 20 18 0 14-13 22-33 20zM515 407c-1-1 0-86 0-87 1 0 10 0 22 0l20 0l4 1c19 7 22 32 5 38-3 1-3 4 1 5 4 1 11 7 11 10 0 0 1 1 2 2 3 7-1 21-8 26-7 5-11 6-36 6l-20 0l-1-1zM596 407c-1-1-1-63 0-64 1-1 3-1 7-1 4 0 6 0 7 1 1 0 1 64 0 64-1 1-13 1-14 0zM629 408c-1-1-1-87 0-88 1-3 11 4 13 10 2 4 2 77 0 77-1 1-12 1-13 1zM689 398c7-2 11-7 11-15 0-6-1-7-6-5-1 0-4 0-7 1-11 1-15 4-15 10 0 8 8 12 17 9zM558 394c11-6 10-19-1-24l-3-2l-11 0c-14 0-13-2-13 14 0 15-1 14 13 14l12 0l3-2zM554 356c11-5 11-18 1-23-4-2-23-2-25 0-1 2-1 21 1 23l1 2l9-1c10 0 10 0 13-1zM600 330c-3-1-5-3-5-6-1-10 15-12 17-2 1 6-6 11-12 8zM398 296c-14-2-17-3-18-3-1 0-3-1-4-1-3-1-7-2-16-6-20-8-36-21-49-41-1-2-2-4-3-4-1 0-1 0 0-1 0-1 0-3 0-4 0-1 1-3 1-5 1-3 2-5 2-7 1-11 10-32 18-45 5-9 7-11 8-13 1-1 2-3 2-3 1-1 0 1-1 3 0 3-1 5-1 6 0 0 0 2-1 4-1 6 0 20 2 27 0 1 1 3 1 5 11 35 54 56 89 43 9-3 8-3 21 12 2 3 5 6 7 9 4 4 5 5 3 7-2 1-11 6-19 9-11 5-33 9-42 8zM477 259c-1-1-16-19-22-25-1-2-6-7-11-13-5-5-10-12-12-14-7-8-14-16-17-19-4-4-4-5 1-4 1 1 4 2 6 3 2 0 6 1 8 2 12 3 16 5 23 6 8 3 12 4 15 5 11 4 9 4 27-8 4-3 12-9 19-13 6-5 12-10 14-11 2-1 4-3 6-4 13-9 29-21 33-23 6-5 6-4 1 3-3 3-12 16-18 24-3 3-6 7-7 9-2 2-7 9-16 21-2 2-5 7-7 9-5 7-14 18-23 30-18 23-18 23-20 22zM381 190c-1-1-3-2-5-3-3-1-3-2 1-4 1 0 3-2 4-3l2-2l2 2c1 1 4 3 5 3 3 2 3 3 1 4-2 1-5 3-6 4-1 1-3 1-4-1z"/></svg>';
const SPK={sp1:'Pertama',sp2:'Kedua',sp3:'Ketiga'};
function spSurat(r){
  const ls=r.k==='lisan',n=+r.k.slice(2),pr=n>1&&S.iz.sp.filter(x=>x.uid===r.uid&&x.k==='sp'+(n-1)&&x.d<=r.d&&x.until>=r.d&&!x.off).sort((a,b)=>a.d<b.d?1:-1)[0];
  const buka=ls?`Pada tanggal ${fpjg(r.d)}, Manajer telah menyampaikan teguran secara lisan kepada karyawan berikut:`:`${pr?`Menindaklanjuti Surat Peringatan ${SPK[pr.k]} Nomor ${esc(pr.no)} tanggal ${fpjg(pr.d)}, dengan`:'Dengan'} ini perusahaan memberikan Surat Peringatan ${SPK[r.k]} kepada:`;
  const tutup=ls?'Teguran ini bersifat pembinaan dan bukan merupakan surat peringatan. '+(r.until?`Masa perbaikan berlaku sampai dengan <b>${fpjg(r.until)}</b>. Apabila Saudara/i kembali melakukan pelanggaran dalam masa tersebut, perusahaan dapat memberikan Surat Peringatan Pertama.`:''):`${r.d>=S.iz.cfg.potMulai?`Selama surat peringatan ini berlaku, insentif target harian, insentif bulanan, dan insentif express Saudara/i ${n===3?'<b>tidak diberikan</b>':`dipotong sebesar <b>${potPct(n)}%</b>`}. `:''}Surat peringatan ini berlaku sejak tanggal ${fpjg(r.d)} sampai dengan <b>${fpjg(r.until)}</b>. Apabila Saudara/i kembali melakukan pelanggaran dalam masa berlaku tersebut, perusahaan dapat ${r.k==='sp3'?'merundingkan pemutusan hubungan kerja sesuai peraturan perundang-undangan yang berlaku':`memberikan Surat Peringatan ${SPK['sp'+(n+1)]}`}.`;
  const isi=t=>`<p class="srq">${esc(t)}</p>`;
  return `<div class="surat"><div class="kop"><div class="lg">${LOGO}</div><div><span class="kj">Spesialis Cuci Sepatu, Tas, dan Helm</span><span>Gerai: Ujung Harapan, Pondok Ungu Permai, Villa Gading Harapan, Bekasi</span><span class="km"><i><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="#1b4a8c" stroke-width="2"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></g></svg>Website: www.juraganbilas.com</i><i><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="#e94093" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17" cy="7" r="1.3" fill="#e94093"/></svg>Instagram: @juraganbilas</i></span></div></div><div class="jdl"><b>${ls?'CATATAN TEGURAN LISAN':'SURAT PERINGATAN '+SPK[r.k].toUpperCase()+' (SP '+n+')'}</b><span>Nomor: ${esc(r.no)}</span></div><p>${buka}</p><table class="srt"><tbody><tr><td>Nama</td><td>: <b>${esc(nm(r.uid))}</b></td></tr><tr><td>Jabatan</td><td>: Karyawan</td></tr><tr><td>Pelanggaran</td><td>: ${esc(r.jenis)}</td></tr>${r.kej?`<tr><td>Diketahui</td><td>: ${fpjg(r.kej)}</td></tr>`:''}</tbody></table><p>Adapun uraian kejadiannya adalah sebagai berikut:</p>${isi(r.urai)}<p>Sehubungan dengan hal tersebut, Saudara/i diminta untuk melakukan perbaikan berikut:</p>${isi(r.harap)}<p>${tutup}</p><p>Demikian ${ls?'catatan ini dibuat':'surat peringatan ini disampaikan'} untuk diperhatikan dan dilaksanakan dengan sebaik-baiknya.</p><p class="tgl">${fpjg(r.d)}</p><div class="ttd"><div>Hormat kami,<br>Manajer<span></span><b>${esc(r.by)}</b></div><div>Yang menerima,<br>Karyawan<span></span><b>${esc(nm(r.uid))}</b></div>${r.ttd==='tolak'?`<div>Saksi,<br>&nbsp;<span></span><b>${esc(r.saksi)}</b></div>`:''}</div><p class="small">${r.ttd==='tolak'?`Karyawan menolak menandatangani surat ini pada tanggal ${fpjg(r.tt)}, disaksikan oleh ${esc(r.saksi)}.`:`Tanda tangan karyawan menyatakan telah menerima dan membaca ${ls?'catatan':'surat'} ini, bukan berarti setuju dengan isinya.`}</p>${r.read?`<p class="small">Dibaca di aplikasi pada ${wday(r.read)}.${r.reply?` Tanggapan karyawan: ${esc(r.reply)}`:''}</p>`:''}${r.off?`<p class="small"><b>Dicabut</b> pada ${esc(r.off)}. ${esc(r.offwhy)}</p>`:''}</div>`;
}
function openSpTidak(x){if(!x)return;openDlg(`<div class="ghd"><h2 style="margin:0">${x.k?'Tidak perlu surat':'Hasil rundingan'}</h2><button data-z="close">Tutup</button></div><p><b>${esc(nm(x.u))}.</b> ${esc(x.t)}</p><label class="f" for="zN">${x.k?'Alasan tidak diberi surat':'Hasil rundingan'}</label><textarea id="zN" maxlength="500"></textarea><p class="small muted">Pengingatnya selesai. Owner bisa membaca catatan ini, karyawan tidak.</p><div class="gfoot"><button class="pri" data-z="tidak" data-id="${esc(x.u)}" data-sl="${x.j}">Simpan</button></div>`)}
function openSp(r){
  if(!r)return;Zf='';const mine=r.uid===S.me&&S.view!=='mgr';
  openDlg(`<div class="ghd noprint"><h2 style="margin:0">${SPS[r.k]}</h2><button data-z="close">Tutup</button></div>${spSurat(r)}${mine&&!r.read&&!r.off?`<div class="noprint"><label class="f" for="zN">Tanggapan (boleh kosong)</label><textarea id="zN" maxlength="500"></textarea><p class="small muted">Menekan tombol ini berarti kamu sudah menerima dan membaca, bukan berarti setuju.</p></div>`:''}${S.mgr&&spIsSP(r)&&!r.off&&r.ttd!=='ttd'?`<div class="noprint gitem"><b>Tanda tangan karyawan</b><p class="small muted">${spTtdInfo(r)}. Cetak suratnya, minta karyawan tanda tangan, lalu foto seluruh halamannya sampai tulisannya terbaca. Fotonya boleh menyusul, paling lambat ${S.iz.cfg.lampir} hari kerja setelah ditandatangani.</p>${spFotoBox('Foto surat bertanda tangan')}<p><button class="acc" data-z="ttd" data-id="${esc(r.id)}">Simpan sebagai sudah ditandatangani</button></p>${r.ttd?'':`<details><summary>Karyawan menolak tanda tangan</summary><p class="small muted" style="margin-top:10px">Foto surat dengan tanda tangan saksi boleh dilampirkan lewat tombol di atas.</p><label class="f" for="zX">Nama saksi</label><input id="zX" maxlength="80" autocomplete="off"><p><button data-z="tolakttd" data-id="${esc(r.id)}">Catat penolakan</button></p></details>`}</div>`:''}${S.mgr&&!r.off&&r.ttd==='ttd'?`<details class="noprint" style="margin-top:14px"${r.lamp?'':' open'}><summary>${r.lamp?'Ganti lampiran':'Lampirkan surat bertanda tangan'}</summary>${r.lamp?'':`<p class="small muted" style="margin-top:10px">${spLampInfo(r)}.</p>`}${spFotoBox('Foto surat bertanda tangan')}<p><button class="acc" data-z="lampir" data-id="${esc(r.id)}">Simpan lampiran</button></p></details>`:''}${S.mgr&&!r.off?`<details class="noprint" style="margin-top:14px"><summary>Cabut surat ini</summary><label class="f" for="zN" style="margin-top:10px">Alasan dicabut</label><textarea id="zN" maxlength="300"></textarea><p><button data-z="cabut" data-id="${esc(r.id)}">Cabut</button></p></details>`:''}<div class="gfoot noprint"><button data-z="print">Cetak</button>${mine&&!r.read&&!r.off?`<button class="pri" data-z="baca" data-id="${esc(r.id)}">Saya sudah membaca</button>`:''}</div>`);
}
async function openSurat(judul,ket,fn,id){
  openDlg(`<div class="ghd"><h2 style="margin:0">${judul}</h2><button data-z="close">Tutup</button></div><p>${ket}</p><p id="zX">Memuat foto…</p>`);
  try{const f=await call(fn,S.auth,id),x=$('#zX');if(!x)return;if(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(f)){const i=new Image();i.alt='Foto '+judul.toLowerCase();i.style.maxWidth='100%';i.src=f;x.replaceWith(i)}else x.textContent='Foto tidak ditemukan.'}catch(e){const x=$('#zX');if(x)x.textContent=msg(e)}
}
const openIzFoto=r=>r&&openSurat('Surat dokter',`${esc(nm(r.uid))}, ${izTgl(r)}`,'api_izinFoto',r.id);
const openSpFoto=r=>r&&openSurat(r.ttd==='ttd'?'Surat bertanda tangan':'Surat yang ditolak',`<b>${esc(nm(r.uid))}</b>, ${SPS[r.k]}, ${esc(r.no)}<br><span class="small muted">Dilampirkan ${esc(r.lamp)}</span>`,'api_spFoto',r.id);
const spFotoBox=t=>`<p><button data-z="foto">${t}</button> <span id="zFt" class="small muted">Belum ada foto</span></p><img id="zFi" alt="Foto yang akan dikirim" hidden style="max-width:100%;max-height:260px"><input id="zF" type="file" accept="image/*" hidden>`;
let Zid='';
function openIzSurat(r){if(!r)return;Zf='';Zid=r.id;openDlg(`<div class="ghd"><h2 style="margin:0">Kirim surat dokter</h2><button data-z="close">Tutup</button></div><p>${esc(izJ(r.k).n)}, ${izTgl(r)}</p><p><button data-z="foto">Foto surat dokter</button> <span id="zFt" class="small muted">Belum ada foto</span></p><input id="zF" type="file" accept="image/*" hidden><div class="gfoot"><button class="pri" data-z="surat">Kirim</button></div>`)}
// Surat harus terbaca, jadi tidak dipotong kotak seperti selfie
function kecil(i){
  const c=document.createElement('canvas'),w=i.naturalWidth,h=i.naturalHeight;
  for(const [px,q] of [[1300,.6],[1100,.55],[950,.5],[800,.45],[640,.4]]){const s=Math.min(1,px/Math.max(w,h));c.width=Math.round(w*s);c.height=Math.round(h*s);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',q);if(d.length<=172000)return d}
  throw new Error('Foto terlalu besar. Coba lagi.');
}
$('#dlg').addEventListener('change',async e=>{
  const t=e.target;if(t.id==='zK'){izSync();return}
  if(t.id==='zU'){if($('#zK'))izSync();else{spInfo();$('#zP').value=t.value&&spNaik(spAda(t.value))||'lisan';spLama()}return}
  if(t.id==='zS'&&$('#zE')&&$('#zE').value<t.value){$('#zE').value=t.value;return}
  if(t.id==='zP'||t.id==='zJ'){spLama();return}
  if(t.id!=='zF'||!t.files[0])return;
  try{const u=URL.createObjectURL(t.files[0]),i=new Image();i.src=u;await i.decode();URL.revokeObjectURL(u);Zf=kecil(i);if($('#zFt'))$('#zFt').textContent='Foto siap dikirim.';const p=$('#zFi');if(p){p.src=Zf;p.hidden=false}}catch(x){toast('Foto tidak bisa dibaca. Coba lagi.')}t.value='';
});
$('#dlg').addEventListener('click',async e=>{
  const b=e.target.closest('[data-z]');if(!b)return;const a=b.dataset.z,id=b.dataset.id,v=k=>($('#'+k)?.value||'').trim();
  if(a==='close'){closeG();return}if(a==='foto'){$('#zF').click();return}if(a==='print'){window.print();return}
  let fn,arg,ok;const n=v('zN');
  if(a==='send'){
    const k=v('zK');if(S.mgr&&!v('zU')){toast('Pilih karyawan dulu.');return}if(!k){toast('Pilih jenis pengajuan.');return}if(k==='ganti'&&!v('zG')){toast('Isi tanggal masuk pengganti.');return}if(n.length<5&&k!=='haid'){toast('Tulis alasannya.');return}
    fn='api_izin';arg={uid:v('zU'),k,s:v('zS'),e:v('zE'),g:v('zG'),why:n,foto:izJ(k).surat?Zf:''};ok=S.mgr?'Tersimpan.':'Pengajuan terkirim ke Manajer.';
  }else if(a==='acc'||a==='no'){if(a==='no'&&n.length<5){toast('Tulis alasannya.');return}fn='api_izinCek';arg={id,ok:a==='acc',note:n};ok=a==='acc'?'Di-ACC.':'Tersimpan.'}
  else if(a==='surat'){if(!Zf){toast('Foto suratnya dulu.');return}fn='api_izinSurat';arg={id:Zid,foto:Zf};ok='Surat dokter terkirim.'}
  else if(a==='sp'){if(!v('zU')){toast('Pilih karyawan dulu.');return}if(!v('zJ')){toast('Pilih jenis pelanggaran.');return}fn='api_sp';arg={uid:v('zU'),k:v('zP'),d:v('zS'),kej:v('zW'),bln:+v('zL'),jenis:v('zJ'),urai:n,harap:v('zH')};ok='Tersimpan dan terkirim ke karyawan.'}
  else if(a==='ttd'||a==='tolakttd'){fn='api_spTtd';arg={id,ok:a==='ttd',saksi:v('zX'),foto:Zf};ok='Tersimpan.'}
  else if(a==='lampir'){if(!Zf){toast('Foto suratnya dulu.');return}fn='api_spLampir';arg={id,foto:Zf};ok='Lampiran tersimpan.'}
  else if(a==='tidak'){fn='api_spTidak';arg={uid:id,jenis:S.iz.cfg.salah[+b.dataset.sl],why:n};ok='Tersimpan.'}
  else if(a==='baca'){fn='api_spBaca';arg={id,reply:n};ok='Tercatat sudah dibaca.'}
  else if(a==='cabut'){fn='api_spCabut';arg={id,why:n};ok='Surat dicabut.'}
  else return;
  b.disabled=true;try{await call(fn,S.auth,arg);toast(ok);closeG();await load()}catch(x){toast(msg(x));b.disabled=false}
});

// ---- lembur ----
const lbRows=(uid,m)=>S.lb.rows.filter(r=>r.uid===uid&&r.date.slice(0,7)===m).sort((a,b)=>a.date<b.date?1:-1);
const lbWait=()=>{const ids=staffIds();return S.lb.rows.filter(r=>!r.st&&ids.includes(r.uid)).sort((a,b)=>a.date<b.date?-1:1)};
// Jam penuh dan uang makan dihitung dari total jam yang di-ACC per hari
function lbOf(uid,m){
  const c=S.lb.cfg,day={};for(const r of lbRows(uid,m))if(r.st==='acc')day[r.date]=(day[r.date]||0)+r.min;
  const v=Object.values(day),j=v.reduce((s,x)=>s+Math.floor(x/60),0),k=v.filter(x=>x>c.lebih*60).length;
  return{jam:j,makan:k,hari:v.length,rp:j*c.jam+k*c.makan,open:lbRows(uid,m).filter(r=>r.st!=='acc').length};
}
const lbToday=()=>S.lb.rows.filter(r=>r.uid===S.me&&r.date===tdy()).sort((a,b)=>(a.st==='acc')-(b.st==='acc')||(a.plan<b.plan?1:-1))[0];
const lbChip=r=>r.st==='acc'?'<span class="chip c-ok">Sudah di-ACC</span>':r.st==='perbaiki'?'<span class="chip c-bad">Perlu diperbaiki</span>':'<span class="chip c-wait">Menunggu ACC Manajer</span>';
const lbNota=r=>r.nota.map(x=>`<div><b>${esc(x.n)}</b> · ${esc(x.c)}</div>`).join('');
const lbPlan=r=>r.plan?jam(r.date+' '+r.plan)+(r.plan2?'–'+jam(r.date+' '+r.plan2)+(r.plan2<r.plan?' (besoknya)':''):''):'';
const lbLama=r=>{if(!r.plan2)return'';const n=mnt(r.plan2)-mnt(r.plan);return lama(n<0?n+1440:n).trim()};
const lbJam=r=>r.plan?`${lbPlan(r)}<div class="small muted">${r.st==='acc'?lama(r.min).trim()||'0 menit':lbLama(r)}</div>`:'–';
function lbTable(rows,who){
  return `<div class="scroll"><table class="stack"><thead><tr>${who?'<th>Nama</th>':''}<th>Tanggal</th><th>Nota yang dikerjakan</th><th>Jam lembur</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr>${who?`<td><b>${esc(nm(r.uid))}</b></td>`:''}<td>${fdate(r.date)}</td><td>${lbNota(r)}</td><td>${lbJam(r)}</td><td>${lbChip(r)}${r.mnote?`<div class="small">${esc(r.mnote)}</div>`:''}</td><td>${S.mgr&&r.st!=='acc'?`<button class="acc" data-act="lbcek" data-id="${esc(r.id)}">Cek</button>`:S.mgr?`<button data-act="lbcek" data-id="${esc(r.id)}">Ubah</button>`:''}</td></tr>`).join('')}</tbody></table></div>`;
}
const lbRule=()=>{const c=S.lb.cfg;return `Upah lembur ${rupiah(c.jam)} per jam penuh, dihitung dari jam yang di-ACC Manajer. Lembur lebih dari ${c.lebih} jam sehari dapat uang makan ${rupiah(c.makan)}.`};
function lbCard(){
  if(!S.lb.cfg.jam)return'';const r=lbToday(),id=r?` data-id="${esc(r.id)}"`:'',ok=r&&r.st==='acc';
  const t=!r?'<p class="muted">Mau lembur? Ajukan jam mulai, jam selesai, dan nota yang akan dikerjakan. Setelah di-ACC Manajer, upahnya langsung dihitung tanpa absen lembur.</p>':`<p>${lbChip(r)}${r.plan?` ${lbPlan(r)}${ok?` (${lama(r.min).trim()||'0 menit'})`:''}.`:''}</p>${r.mnote&&r.st?`<p><b>Manajer:</b> ${esc(r.mnote)}</p>`:''}${lbNota(r)}`;
  const b=!r||ok?`<button data-act="lbnew">Ajukan lembur${ok?' lagi':''}</button>`:`<button ${r.st?'class="acc"':''} data-act="lbnew"${id}>${r.st?'Perbaiki':'Ubah'}</button><button data-act="lbdel"${id}>Hapus</button>`;
  return `<section class="sec"><div class="panel"><h2>Lembur hari ini</h2>${t}<div class="acts" style="margin-top:14px">${b}<button data-act="go" data-to="lembur">Riwayat lembur</button></div></div></section>`;
}
function lbMonth(uid,m){const x=lbOf(uid,m),rows=lbRows(uid,m);return tiles([['Jam lembur dibayar',x.jam+' jam'],['Uang makan lembur',x.makan+' kali'],['Upah lembur',rupiah(x.rp)]])+(rows.length?lbTable(rows):'<div class="empty">Belum ada lembur bulan ini.</div>')}
const vLembur=()=>`<p><button class="lnk" data-act="go" data-to="home">← Menu</button></p>${lbCard()}<section class="sec"><h2>Lembur ${monthLabel(curMonth())}</h2><div style="margin-bottom:14px">${monthSel()}</div>${lbMonth(S.me,curMonth())}<p class="small muted">${lbRule()} Yang dihitung hanya waktu di luar jam shift.</p></section>`;
function lbBoss(){
  const w=lbWait(),ids=staffIds(),m=tdy().slice(0,7),wk=new Set(w.map(r=>r.id)),now=S.lb.rows.filter(r=>ids.includes(r.uid)&&!wk.has(r.id)&&r.date>=tdy()),rec=ids.map(u=>({u,x:lbOf(u,m)})),all=S.lb.rows.filter(r=>ids.includes(r.uid)&&r.date.slice(0,7)===m&&!wk.has(r.id)).sort((a,b)=>a.date<b.date?1:-1);
  return `<section class="sec" id="lbSec"><h2>Lembur${w.length?` <span class="badge">${w.length}</span>`:''}</h2>${w.length?`<p class="small muted">${S.mgr?'Cocokkan nota, konsumen, dan jam lemburnya, lalu ACC atau minta diperbaiki. Jam yang di-ACC langsung masuk hitungan upah.':'Menunggu ACC Manajer.'}</p>${lbTable(w,1)}`:''}${now.length?`<h3 style="margin:18px 0 8px">Hari ini</h3>${lbTable(now,1)}`:w.length?'':'<div class="empty">Tidak ada lembur hari ini.</div>'}<details class="lv" data-key="lbrek" style="margin-top:12px" ${S.open.lbrek?'open':''}><summary><span>Rekap ${monthLabel(m)}</span><span>${rec.reduce((s,r)=>s+r.x.jam,0)} jam</span></summary><div style="padding:8px 14px 14px"><div class="scroll"><table class="stack"><thead><tr><th>Nama</th><th>Hari lembur</th><th>Jam dibayar</th><th>Uang makan</th><th>Upah lembur</th></tr></thead><tbody>${rec.map(({u,x})=>`<tr><td><b>${esc(nm(u))}</b></td><td>${x.hari} hari</td><td>${x.jam} jam</td><td>${x.makan} kali</td><td>${rupiah(x.rp)}</td></tr>`).join('')}</tbody></table></div>${all.length?lbTable(all,1):''}<p class="small muted">${lbRule()}</p></div></details></section>`;
}
const lbLine=x=>`<div class="row lbrow" style="margin-top:10px;flex-wrap:nowrap"><div style="flex:1 1 90px"><input data-n maxlength="40" autocomplete="off" aria-label="Nomor nota" placeholder="Nomor nota" value="${esc(x.n)}"></div><div style="flex:1 1 120px"><input data-c maxlength="60" autocomplete="off" aria-label="Nama konsumen" placeholder="Nama konsumen" value="${esc(x.c)}"></div></div>`;
const lbTb=(id,l,v)=>{const pl=(v||'').split(':'),opt=(n,s,i)=>Array.from({length:n},(_,k)=>p2(k*s)).map(x=>`<option ${x===pl[i]?'selected':''}>${x}</option>`).join('');return `<div><label class="f" for="${id}H">${l}</label><div class="dtx"><select id="${id}H" style="flex:1 1 54px"><option value="">Jam</option>${opt(24,1,0)}</select><b>.</b><select id="${id}M" aria-label="Menit"><option value="">Mnt</option>${opt(12,5,1)}</select><span>WIB</span></div></div>`};
const lbTv=i=>{const x=$('#'+i+'H').value,y=$('#'+i+'M').value;return x&&y?x+':'+y:''};
function openLbNew(r){
  openDlg(`<div class="ghd"><h2 style="margin:0">${r?'Ubah pengajuan lembur':'Ajukan lembur'}</h2><button data-l="close">Tutup</button></div>${r&&r.mnote?`<p><b>Yang harus diperbaiki:</b> ${esc(r.mnote)}</p>`:''}<p class="muted">Tulis semua nota yang akan dikerjakan saat lembur ${r?fdate(r.date):'hari ini'}.</p><div class="row">${lbTb('lb','Jam mulai lembur',r&&r.plan)}${lbTb('lz','Jam selesai lembur',r&&r.plan2)}</div><p class="small muted">Upah dihitung dari jam yang di-ACC Manajer. Tidak perlu absen lembur.</p><div class="f" style="font-weight:600;font-size:14px">Nota yang dikerjakan</div><div id="lbList">${(r?r.nota:[{n:'',c:''}]).map(lbLine).join('')}</div><p><button data-l="add">+ Tambah nota</button></p><div class="gfoot"><button class="pri" data-l="send" data-id="${r?esc(r.id):''}">Kirim ke Manajer</button></div>`);
}
function openLbCek(r){
  if(!r)return;openDlg(`<div class="ghd"><h2 style="margin:0">Cek lembur ${esc(nm(r.uid))}</h2><button data-l="close">Tutup</button></div><p>${fdate(r.date)}${r.plan?` · <b>${lbPlan(r)} WIB</b>${r.plan2?` (${lbLama(r)})`:''}`:''} · ${r.nota.length} nota</p>${lbNota(r)}<h3 style="margin:18px 0 8px">Jam yang di-ACC</h3><div class="row">${lbTb('lb','Mulai',r.plan)}${lbTb('lz','Selesai',r.plan2)}</div><p class="small muted">Ubah kalau mau dibatasi, lalu tekan ${r.st==='acc'?'Simpan jam':'ACC lembur'}. Upah dihitung dari jam ini.</p><label class="f" for="lbNote" style="margin-top:14px">${r.st==='acc'?'Alasan (wajib kalau ACC dibatalkan)':'Yang harus diperbaiki (wajib kalau tidak sesuai)'}</label><textarea id="lbNote" maxlength="300" placeholder="${r.st==='acc'?'Misalnya: tidak jadi lembur':'Misalnya: nota 1234 sudah selesai, ganti dengan nota lain'}">${r.st==='acc'?'':esc(r.mnote||'')}</textarea><div class="gfoot"><button data-l="no" data-id="${esc(r.id)}">${r.st==='acc'?'Batalkan ACC':'Minta perbaiki'}</button><button class="pri" data-l="acc" data-id="${esc(r.id)}">${r.st==='acc'?'Simpan jam':'ACC lembur'}</button></div>`);
}
$('#dlg').addEventListener('click',async e=>{
  const b=e.target.closest('[data-l]');if(!b)return;const a=b.dataset.l,id=b.dataset.id;
  if(a==='close'){closeG();return}
  if(a==='add'){$('#lbList').insertAdjacentHTML('beforeend',lbLine({n:'',c:''}));$('#lbList').lastElementChild.querySelector('input').focus();return}
  let fn,arg,ok,t1,t2;
  if(a==='send'||a==='acc'){
    t1=lbTv('lb');t2=lbTv('lz');if(!t1||!t2){toast('Isi jam mulai dan jam selesai lembur dulu.');return}if(t1===t2||(t2<t1&&t2>'06:00')){toast('Jam selesai harus sesudah jam mulai, paling lambat 06.00 besoknya.');return}
  }
  if(a==='send'){
    const nota=[...document.querySelectorAll('#lbList .lbrow')].map(x=>({n:x.querySelector('[data-n]').value.trim(),c:x.querySelector('[data-c]').value.trim()})).filter(x=>x.n||x.c);
    if(!nota.length||nota.some(x=>!/\d/.test(x.n)||x.c.length<2)){toast('Setiap baris wajib diisi nomor nota dan nama konsumen.');return}
    fn='api_lembur';arg={id,nota,jam:t1,sls:t2};ok='Pengajuan lembur terkirim ke Manajer.';
  }else{const note=$('#lbNote').value.trim();if(a==='no'&&note.length<5){toast('Tulis apa yang harus diperbaiki.');return}fn='api_lemburCek';arg={id,ok:a==='acc',note,jam:t1,sls:t2};ok=a==='acc'?'Lembur di-ACC.':'Permintaan perbaikan terkirim ke karyawan.'}
  b.disabled=true;try{await call(fn,S.auth,arg);toast(ok);closeG();await load()}catch(x){toast(msg(x));b.disabled=false}
});

// ---- kasbon: karyawan mengajukan, Owner memutuskan, potongannya masuk hitungan gaji ----
const KB=()=>S.pay.kb||{rows:[],due:{}};
const kbSisa=r=>r.st==='acc'?Math.max(0,r.jml-r.paid):0;
const kbWait=()=>S.own?KB().rows.filter(r=>!r.st):[];
const kbDue=(uid,m)=>((KB().due||{})[uid]||{})[m]||[];
// Sama dengan server: potongan sebatas gaji yang tersisa
const kbCap=(l,left)=>l.map(x=>{const rp=Math.min(x.rp,Math.max(0,left));left-=rp;return{...x,rp,sisa:x.sisa-rp}}).filter(x=>x.rp>0);
const kbSum=l=>(l||[]).reduce((a,x)=>a+x.rp,0);
const kbKe=x=>x.dari>1?`potongan ke-${x.ke} dari ${x.dari}`:'dipotong sekaligus';
const kbPlus=(m,n)=>{const[y,b]=m.split('-').map(Number),d=new Date(y,b-1+n,1);return d.getFullYear()+'-'+pad(d.getMonth()+1)};
const kbChip=r=>!r.st?'<span class="chip c-wait">Menunggu Owner</span>':r.st==='tolak'?'<span class="chip c-bad">Ditolak</span>':r.st==='tutup'?'<span class="chip c-none">Ditutup</span>':kbSisa(r)?'<span class="chip c-ok">Disetujui</span>':'<span class="chip c-ok">Lunas</span>';
const kbCara=n=>n>1?`diangsur ${n} bulan`:'dipotong sekaligus';
function kbPlan(r){const s=kbSisa(r);if(!s)return'';const n=Math.ceil(s/r.ang);return n>1?`${rupiah(r.ang)} per bulan, ${n} kali lagi`:`${rupiah(s)}, satu kali potong`}
function kbTable(rows,who){
  return `<div class="scroll"><table class="stack"><thead><tr>${who?'<th>Nama</th>':''}<th>Tanggal</th><th>Kasbon</th><th>Sisa</th><th>Potongan gaji</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr>${who?`<td><b>${esc(nm(r.uid))}</b></td>`:''}<td>${fdate(r.date)}</td><td><b>${rupiah(r.st&&r.jml?r.jml:r.minta)}</b>${r.jml&&r.jml<r.minta?`<div class="small muted">Diajukan ${rupiah(r.minta)}</div>`:''}<div class="small">${esc(r.why)}</div></td><td>${r.st==='acc'?rupiah(kbSisa(r)):'–'}</td><td>${r.st==='acc'?(kbPlan(r)||'Selesai')+(kbSisa(r)?`<div class="small muted">Mulai gaji ${monthLabel(r.mulai)}</div>`:''):!r.st?`<span class="small muted">Usul: ${kbCara(r.usul)}</span>`:'–'}</td><td>${kbChip(r)}${r.note?`<div class="small">${esc(r.note)}</div>`:''}</td><td>${S.own&&(!r.st||kbSisa(r))?`<button ${r.st?'':'class="acc"'} data-act="kbcek" data-id="${esc(r.id)}">${r.st?'Ubah':'Cek'}</button>`:!r.st&&r.uid===S.me?`<button data-act="kbdel" data-id="${esc(r.id)}">Batalkan</button>`:''}</td></tr>`).join('')}</tbody></table></div>`;
}
const kbUrut=l=>[...l].sort((a,b)=>a.date<b.date?1:-1);
const kbSmall=()=>{const l=KB().rows,s=l.reduce((a,r)=>a+kbSisa(r),0),x=kbUrut(l)[0];return l.some(r=>!r.st)?'Menunggu keputusan Owner':s?`Sisa ${rupiah(s)}`:x&&x.st==='tolak'?'Pengajuan terakhir ditolak, lihat alasannya':'Ajukan kasbon ke Owner'};
function vKasbon(){
  const l=kbUrut(KB().rows),w=l.some(r=>!r.st),s=l.reduce((a,r)=>a+kbSisa(r),0),n=l.filter(kbSisa).reduce((a,r)=>a+Math.min(r.ang,kbSisa(r)),0);
  return `<p><button class="lnk" data-act="go" data-to="home">← Menu</button></p><section class="sec"><h2>Kasbon</h2>${tiles([['Sisa kasbon',rupiah(s)],['Potongan gaji per bulan',rupiah(n)]])}<div class="acts" style="margin:14px 0">${w?'<p class="muted" style="margin:0">Pengajuanmu sedang menunggu keputusan Owner.</p>':'<button class="acc" data-act="kbnew">Ajukan kasbon</button>'}</div>${l.length?kbTable(l):'<div class="empty">Belum ada kasbon.</div>'}<p class="small muted">Owner yang menentukan jumlah, angsuran, dan bulan mulai dipotong. Potongannya otomatis masuk ke hitungan gaji.</p></section>`;
}
function kbBoss(){
  if(S.pay.lock)return pinLock();const l=kbUrut(KB().rows),w=l.filter(r=>!r.st).reverse(),j=l.filter(kbSisa),x=l.filter(r=>r.st&&!kbSisa(r));
  return `<section class="sec"><h2>Kasbon karyawan</h2>${tiles([['Pengajuan menunggu keputusan',w.length],['Total sisa kasbon',rupiah(j.reduce((a,r)=>a+kbSisa(r),0))]])}</section><section class="sec"><h2>Menunggu keputusan</h2>${w.length?kbTable(w,1):'<div class="empty">Tidak ada pengajuan baru.</div>'}</section><section class="sec"><h2>Sedang berjalan</h2>${j.length?kbTable(j,1):'<div class="empty">Tidak ada kasbon berjalan.</div>'}</section>${x.length?`<section class="sec"><h2>Selesai dan ditolak</h2>${kbTable(x,1)}</section>`:''}`;
}
const kbAlert=()=>kbWait().length&&S.tab!=='kasbon'?`<div class="note"><b>${kbWait().length} pengajuan kasbon menunggu keputusan Owner.</b><div style="margin-top:10px"><button class="acc" data-act="go" data-to="kasbon">Buka kasbon</button></div></div>`:'';
function openKbNew(){
  openDlg(`<div class="ghd"><h2 style="margin:0">Ajukan kasbon</h2><button data-kb="close">Tutup</button></div><label class="f" for="kbJ" style="margin-top:14px">Jumlah (Rp)</label><input id="kbJ" type="text" inputmode="numeric" maxlength="12" autocomplete="off" placeholder="Misalnya 500.000"><label class="f" for="kbW" style="margin-top:14px">Keperluan</label><textarea id="kbW" maxlength="300" placeholder="Misalnya: biaya sekolah anak"></textarea><label class="f" for="kbK" style="margin-top:14px">Usul pembayaran</label><select id="kbK"><option value="1">Dipotong sekaligus</option>${[2,3,4,5,6,8,10,12].map(n=>`<option value="${n}">Diangsur ${n} bulan</option>`).join('')}</select><p class="small muted">Keputusan akhir ada di Owner.</p><div class="gfoot"><button class="pri" data-kb="send">Kirim ke Owner</button></div>`);
}
let K=null;
const kbNum=v=>+String(v||'').replace(/\D/g,'')||0;
function openKbCek(r){
  if(!r)return;const b=r.st==='acc',t=tdy().slice(0,7),fin=m=>{const s=slipOf(r.uid,m);return s&&s.status==='final'};K=r;
  const ms=[0,1,2,3].map(n=>kbPlus(t,n));if(b&&!ms.includes(r.mulai))ms.unshift(r.mulai);const sel=b?r.mulai:fin(t)?ms[1]:t,opt=[1,2,3,4,6,12],u=b?0:r.usul,rt=rateOf(r.uid),lain=KB().rows.filter(x=>x.uid===r.uid&&x.id!==r.id).reduce((a,x)=>a+kbSisa(x),0);if(!b&&!opt.includes(u))opt.push(u);opt.sort((x,y)=>x-y);
  openDlg(`<div class="ghd"><h2 style="margin:0">Kasbon ${esc(nm(r.uid))}</h2><button data-kb="close">Tutup</button></div><p><b>${rupiah(r.minta)}</b> · diajukan ${fdate(r.date)}<br>Keperluan: ${esc(r.why)}<br>Usul karyawan: ${kbCara(r.usul)}</p>${b?`<p>Sudah dipotong ${rupiah(r.paid)}, sisa <b>${rupiah(kbSisa(r))}</b>.</p>`:''}${lain?`<p><b>Masih ada kasbon lain dengan sisa ${rupiah(lain)}.</b></p>`:''}${rt&&rt.on?'':'<div class="note">Karyawan ini belum dicentang di menu Gaji. Kasbonnya baru terpotong setelah gajinya dihitung di aplikasi.</div>'}
  <label class="f" for="kbJ">Jumlah yang disetujui (Rp)</label><input id="kbJ" type="text" inputmode="numeric" maxlength="12" autocomplete="off" value="${Number(b?r.jml:r.minta).toLocaleString('id-ID')}">
  <div class="f" style="font-weight:600;font-size:14px;margin-top:16px">Cara potong ${b?'sisa kasbon':'gaji'}</div><div class="catgrid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">${opt.map(n=>`<label class="chk panel" style="padding:10px 12px"><input type="radio" name="kbK" value="${n}" ${n===u?'checked':''}> ${n>1?`Angsur ${n} bulan`:'Potong sekaligus'}</label>`).join('')}<label class="chk panel" style="padding:10px 12px"><input type="radio" name="kbK" value="x" ${b?'checked':''}> Nominal sendiri</label></div>
  <div id="kbAx" ${b?'':'hidden'}><label class="f" for="kbA" style="margin-top:14px">Potongan per bulan (Rp)</label><input id="kbA" type="text" inputmode="numeric" maxlength="12" autocomplete="off" value="${b?Number(r.ang).toLocaleString('id-ID'):''}"></div>
  <label class="f" for="kbM" style="margin-top:14px">Mulai dipotong dari gaji</label><select id="kbM">${ms.map(m=>`<option value="${m}" ${m===sel?'selected':''}>${monthLabel(m)}${fin(m)?' (slip sudah final)':''}</option>`).join('')}</select>
  <div class="panel" id="kbP" style="margin-top:14px"></div>
  <label class="f" for="kbN" style="margin-top:14px">Catatan untuk karyawan (wajib kalau ${b?'ditutup':'ditolak'})</label><textarea id="kbN" maxlength="300">${b?esc(r.note):''}</textarea>${b?'<p class="small muted">Tutup kasbon kalau sisanya dibayar tunai atau kasbonnya tidak jadi. Setelah ditutup, gaji tidak dipotong lagi.</p>':''}
  <div class="gfoot"><button data-kb="${b?'tutup':'tolak'}">${b?'Tutup kasbon':'Tolak'}</button><button class="pri" data-kb="acc">${b?'Simpan perubahan':'ACC kasbon'}</button></div>`);kbPrev();
}
// Jumlah, potongan per bulan, dan lama angsuran dari pilihan Owner. Potongan dibulatkan ke atas ke Rp1.000
function kbHit(){
  const j=kbNum($('#kbJ').value),s=j-K.paid,v=document.querySelector('[name=kbK]:checked')?.value,a=v==='x'?kbNum($('#kbA').value):v==='1'?s:Math.ceil(s/+v/1000)*1000,ang=Math.min(a,s);
  return{j,s,ang,n:ang>0?Math.ceil(s/ang):0,mulai:$('#kbM').value};
}
function kbPrev(){
  $('#kbAx').hidden=document.querySelector('[name=kbK]:checked')?.value!=='x';const h=kbHit(),p=(rateOf(K.uid)||{rate:{}}).rate.pokok||0;
  if(h.s<=0||h.ang<=0){$('#kbP').innerHTML='<span class="muted">Isi jumlah dan cara potongnya.</span>';return}
  const last=h.s-h.ang*(h.n-1),m0=h.mulai<tdy().slice(0,7)?tdy().slice(0,7):h.mulai;
  $('#kbP').innerHTML=(h.n>1?`<b>${rupiah(h.ang)} per bulan, ${h.n} kali</b><div class="small">Mulai gaji ${monthLabel(m0)}, selesai ${monthLabel(kbPlus(m0,h.n-1))}.${last<h.ang?` Potongan terakhir ${rupiah(last)}.`:''}</div>`:`<b>${rupiah(h.s)}, sekali potong</b><div class="small">Dipotong dari gaji ${monthLabel(m0)}.</div>`)+(p&&h.ang>p/2?`<div class="small" style="margin-top:6px"><b>Potongannya lebih dari setengah gaji pokok (${rupiah(p)}).</b></div>`:'');
}
$('#dlg').addEventListener('input',e=>{const t=e.target;if(['kbJ','kbA'].includes(t.id)){const n=kbNum(t.value);t.value=n?n.toLocaleString('id-ID'):''}if(K&&$('#kbP')&&(t.name==='kbK'||['kbJ','kbA','kbM'].includes(t.id)))kbPrev()});
$('#dlg').addEventListener('click',async e=>{
  const b=e.target.closest('[data-kb]');if(!b)return;const a=b.dataset.kb;let fn,arg,ok;
  if(a==='close'){K=null;closeG();return}
  if(a==='send'){arg={jml:kbNum($('#kbJ').value),why:$('#kbW').value.trim(),kali:+$('#kbK').value};if(arg.jml<10000){toast('Isi jumlah kasbon, paling sedikit Rp 10.000.');return}if(arg.why.length<5){toast('Tulis keperluan kasbonnya.');return}fn='api_kasbon';ok='Pengajuan kasbon terkirim ke Owner.'}
  else{const note=$('#kbN').value.trim(),h=kbHit();fn='api_kasbonCek';arg={id:K.id,act:a,note};
    if(a==='acc'){if(h.s<=0||h.ang<=0){toast('Isi jumlah dan cara potongnya dulu.');return}Object.assign(arg,{jml:h.j,ang:h.ang,mulai:h.mulai});ok=K.st?'Kasbon diubah.':'Kasbon disetujui.'}
    else{if(note.length<5){toast('Tulis alasannya supaya karyawan tahu.');$('#kbN').focus();return}ok=a==='tolak'?'Kasbon ditolak.':'Kasbon ditutup.'}}
  b.disabled=true;try{await call(fn,S.auth,arg);toast(ok);K=null;closeG();await load()}catch(x){toast(msg(x));b.disabled=false}
});

// ---- performa ----
const PK={harian:'Harian',mingguan:'Mingguan',bulanan:'Bulanan',level:'Level'};
let R=null;
const golName=c=>'Gol '+c[0]+' '+c[1];
const monday=s=>addDays(s,-((parseYmd(s).getDay()+6)%7));
function pRange(k,p){const c=S.perf.cfg;if(k==='harian')return{s:p,e:p,tgt:c.hari};if(k==='mingguan')return{s:p,e:addDays(p,6),tgt:c.minggu};const[y,m]=p.split('-').map(Number),n=new Date(y,m,0).getDate();return{s:p+'-01',e:p+'-'+pad(n),tgt:(n-c.libur)*c.hari}}
function pLabel(k,p){return k==='harian'?fdate(p):k==='mingguan'?fdate(p).replace(/ \d{4}$/,'')+' – '+fdate(addDays(p,6)):k==='bulanan'?monthLabel(p):golName(p)+', target '+fdate(p.slice(3))}
const pNow=k=>k==='harian'?tdy():k==='mingguan'?monday(tdy()):tdy().slice(0,7);
const pOpts=k=>k==='bulanan'?monthOpts():Array.from({length:k==='harian'?31:12},(_,i)=>addDays(pNow(k),-i*(k==='harian'?1:7))).concat(k==='harian'&&S.pp[k]&&S.pp[k]<addDays(tdy(),-30)?[S.pp[k]]:[]);
function pSum(uid,k,p){const r=pRange(k,p),ds=S.daily.filter(d=>d.uid===uid&&d.date>=r.s&&d.date<=r.e);return{...r,ds,n:ds.length,tot:ds.reduce((a,d)=>a+d.qty,0),run:r.e>=tdy()}}
function pChip(x,k){return x.tot>=x.tgt?'<span class="chip c-ok">Tercapai</span>':x.run?`<span class="chip c-wait">Berjalan, kurang ${x.tgt-x.tot}</span>`:k==='harian'&&!x.n?'<span class="chip c-none">Tidak diisi</span>':`<span class="chip c-bad">Kurang ${x.tgt-x.tot}</span>`}
const pBar=(a,b)=>`<div class="bar2" style="max-width:220px"><i style="width:${Math.min(100,Math.round(a/b*100))}%"></i></div>`;
const tiles=a=>`<div class="tiles">${a.map(x=>`<div class="tile"><b>${esc(x[1])}</b><span>${esc(x[0])}</span></div>`).join('')}</div>`;
const unit=k=>k==='level'?'ceklis':'pcs';
const chkChip=d=>d.st==='acc'?'<span class="chip c-ok">Sudah ACC</span>':d.st==='perbaiki'?'<span class="chip c-bad">Minta perbaikan</span>':'<span class="chip c-wait">Menunggu ACC</span>';
function chkCell(d){if(!d)return'<span class="small muted">Belum ada isian</span>';return S.mgr?`${d.st?chkChip(d)+' ':''}<button data-act="check" data-id="${esc(d.id)}" class="${d.st?'':'pri'}">${d.st?'Ubah':'Cek'}</button>`:chkChip(d)}
const chkDue=d=>addDays(d.at.slice(0,10),2);
const chkRows=()=>{const ids=staffIds();return S.daily.filter(d=>d.date>=(S.perf.cfg.mulai||'9')&&ids.includes(d.uid))};
function chkWork(){const g={};for(const d of chkRows())if(!d.st){const x=g[d.date]=g[d.date]||{acc:d.date,n:0,due:chkDue(d)};x.n++;if(chkDue(d)<x.due)x.due=chkDue(d)}return Object.values(g)}
function openCheck(d){
  if(!d)return;R={d};
  openDlg(`<div class="ghd"><h2 style="margin:0">Cek ${esc(nm(d.uid))} · ${fdate(d.date)}</h2><button data-r="close">Tutup</button></div><div class="tiles" style="margin-top:14px"><div class="tile"><b>${d.qty} pcs</b><span>Diisi karyawan, target ${S.perf.cfg.hari} pcs</span></div><div class="tile"><b>${rupiah(bonusOf(d.qty,d.date)-potCut(bonusOf(d.qty,d.date),d.uid,d.date))}</b><span>Insentif hari itu${potCut(bonusOf(d.qty,d.date),d.uid,d.date)?`, sudah dipotong karena SP ${potSp(d.uid,d.date)}`:''}</span></div></div>${isiOf(d).length?`<ul>${isiOf(d).map(x=>`<li>${esc(kjN(x.j))}: <b>${x.q} pcs</b>${x.n?`, didampingi ${esc(x.n)}`:''}</li>`).join('')}</ul>`:''}${d.note?`<p>Catatan karyawan: ${esc(d.note)}</p>`:''}<p class="small muted">Disimpan ${fdate(d.at.replace(' ','T'))}. Cocokkan dengan nota atau jumlah cucian yang selesai hari itu.</p>${!d.st&&d.mnote?`<p class="small">Sudah diperbaiki karyawan. Permintaanmu sebelumnya: ${esc(d.mnote)}</p>`:''}<label class="f" for="ckNote">Yang harus diperbaiki (wajib kalau tidak sesuai)</label><textarea id="ckNote" maxlength="300" placeholder="Misalnya: di nota hanya 8 pasang, tolong cek lagi">${d.st==='perbaiki'?esc(d.mnote):''}</textarea><div class="gfoot"><button data-r="fix">Minta perbaikan</button><button class="pri" data-r="acc">Sesuai, ACC</button></div>`);
}
const taskOf=(uid,k,p)=>S.perf.tasks.find(t=>t.uid===uid&&t.k===k&&t.p===p);
const openWork=()=>[...chkWork(),...S.perf.tasks,...S.perf.reps].filter(t=>!t.done).sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:(a.acc?0:a.uid?1:2)-(b.acc?0:b.uid?1:2));
const dueChip=t=>t.due<tdy()?'<span class="chip c-bad">Terlambat</span>':`<span class="chip c-wait">Batas ${fdate(t.due)}</span>`;
function revCell(t){if(!t)return'';if(t.done)return'<span class="chip c-ok">Sudah direview</span>';return S.mgr?`<button data-act="review" data-uid="${esc(t.uid)}" data-k="${t.k}" data-p="${esc(t.p)}">Review</button>`:'<span class="chip c-bad">Belum direview</span>'}
function lvStat(l){return l.code&&!l.target?'<span class="chip c-none">Masa kerja belum diisi</span>':!l.code?'<span class="chip c-ok">Semua lulus</span>':tdy()>l.target?'<span class="chip c-bad">Lewat target</span>':'<span class="chip c-ok">Sesuai target</span>'}
function kpiHtml(){
  const m=tdy().slice(0,7),ids=staffIds(),f=a=>{const x=a.filter(t=>t.due.slice(0,7)===m&&(t.done||t.due<tdy())),ok=x.filter(t=>t.done&&t.done<=t.due).length;return x.length?`${Math.round(ok/x.length*100)}% (${ok}/${x.length})`:'–'};
  const tot=ids.reduce((a,u)=>a+pSum(u,'bulanan',m).tot,0),tg=pRange('bulanan',m).tgt*ids.length,ls=ids.map(u=>S.perf.lv[u]).filter(Boolean);
  return `<section class="sec"><h2>Target Manajer · ${monthLabel(m)}</h2>${tiles([['ACC dan review tepat waktu',f([...S.perf.tasks,...chkRows().map(d=>({due:chkDue(d),done:d.st?d.cat.slice(0,10):''}))])],['Laporan ke Owner tepat waktu',f(S.perf.reps)],[`Cucian tim dari target ${tg} pcs`,tot+' pcs'],['Karyawan sesuai target level',ls.filter(l=>!l.code||(l.target&&tdy()<=l.target)).length+' dari '+ls.length]])}<p class="small muted">Target Manajer: semua ACC, review, dan laporan selesai sebelum batas. Batas setelah periode berakhir: harian 2 hari, mingguan 3 hari, bulanan 5 hari, level 7 hari.</p></section>`;
}
function workHtml(){
  const w=openWork(),max=S.wall?w.length:4;
  let h=`<section class="sec"><h2>${S.mgr?'Wajib dikerjakan':'Belum dikerjakan Manajer'}${w.length?` <span class="badge">${w.length}</span>`:''}</h2>`;
  if(!w.length)return h+'<div class="empty">Semua ACC, review, dan laporan sudah selesai.</div></section>';
  h+='<div class="cards">'+w.slice(0,max).map(t=>t.acc?`<div class="card"><div class="hd"><h3>Cek target harian</h3>${dueChip(t)}</div><div class="small muted">${fdate(t.acc)} · <b style="color:var(--ink)">${t.n} karyawan menunggu ACC</b></div>${S.mgr?`<div><button class="pri" data-act="cekday" data-p="${t.acc}">Cek sekarang</button></div>`:''}</div>`:`<div class="card"><div class="hd"><h3>${t.uid?'Review '+esc(nm(t.uid)):'Laporan '+PK[t.k].toLowerCase()+' ke Owner'}</h3>${dueChip(t)}</div><div class="small muted">${t.uid?PK[t.k]+' · ':''}${esc(pLabel(t.k,t.p))}${t.uid?` · <b style="color:var(--ink)">${t.tot} dari ${t.tgt} ${unit(t.k)}</b>`:''}</div>${S.mgr?(t.uid?`<div>${revCell(t)}</div>`:t.wait?`<div class="small">Selesaikan ${t.wait} ACC atau review dulu, lalu laporan bisa dikirim.</div>`:`<div><button class="pri" data-act="report" data-k="${t.k}" data-p="${t.p}">Buat laporan</button></div>`):''}</div>`).join('')+'</div>';
  if(w.length>max)h+=`<p><button data-act="wall">Tampilkan ${w.length-max} lagi</button></p>`;
  return h+'</section>';
}
function vPerf(){
  const k=S.pk,ids=staffIds();
  let h=(S.own?kpiHtml():'')+workHtml()+expMgr();
  h+=`<section class="sec" id="perfSec"><h2>Performa karyawan</h2><div class="row" style="margin-bottom:14px;justify-content:flex-start">${Object.keys(PK).map(x=>`<button data-act="pk" data-k="${x}" class="${x===k?'pri':''}" aria-pressed="${x===k}">${PK[x]}</button>`).join('')}</div>`;
  if(!ids.length)return h+'<div class="empty">Belum ada karyawan.</div></section>';
  if(k==='level'){
    const rows=ids.filter(u=>S.perf.lv[u]).map(u=>({u,l:S.perf.lv[u],t:S.perf.tasks.filter(t=>t.uid===u&&t.k==='level').pop()}));
    h+=`<p class="small muted">Target: lulus 1 golongan setiap ${S.perf.cfg.gol} hari.</p><div class="scroll"><table class="stack"><thead><tr><th>Nama</th><th>Level</th><th>Golongan sekarang</th><th>Target lulus</th><th>Status</th><th>Review</th></tr></thead><tbody>${rows.map(r=>{const g=curGol(r.u),d=g?g.its.filter(i=>passed(r.u,i.id)).length:0;return `<tr><td><b>${esc(nm(r.u))}</b></td><td>${esc(LVNAME[r.l.l])}</td><td>${g?`${golLabel(g)}: ${d}/${g.its.length} ceklis${pBar(d,g.its.length)}`:'Selesai'}</td><td>${fdate(r.l.target)}</td><td>${lvStat(r.l)}</td><td>${revCell(r.t)}</td></tr>`}).join('')}</tbody></table></div></section>`;
  }else{
    const os=pOpts(k),p=os.includes(S.pp[k])?S.pp[k]:os[0],rows=ids.map(u=>({u,x:pSum(u,k,p)})).sort((a,b)=>b.x.tot-a.x.tot),r0=pRange(k,p),tot=rows.reduce((a,r)=>a+r.x.tot,0),hit=rows.filter(r=>r.x.tot>=r.x.tgt).length;
    h+=`<div style="margin-bottom:14px"><label class="f" for="ppSel">Periode</label><select id="ppSel" style="max-width:300px">${os.map(o=>`<option value="${o}" ${o===p?'selected':''}>${pLabel(k,o)}</option>`).join('')}</select></div>`;
    h+=tiles([['Target per karyawan',r0.tgt+' pcs'],['Total cucian tim',tot+' pcs'],['Capai target',hit+' dari '+rows.length],[r0.e>=tdy()?'Masih di bawah target':'Di bawah target',rows.length-hit]]);
    h+=`<div class="scroll"><table class="stack"><thead><tr><th>Nama</th><th>Capaian</th><th>Hari diisi</th><th>Status</th><th>ACC dan review</th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(nm(r.u))}</b></td><td>${r.x.tot} dari ${r.x.tgt} pcs${pBar(r.x.tot,r.x.tgt)}</td><td>${r.x.n}</td><td>${pChip(r.x,k)}</td><td><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">${k==='harian'?chkCell(r.x.ds[0]):`<span class="small">${r.x.ds.filter(d=>d.st==='acc').length} dari ${r.x.n} hari di-ACC</span>`}${revCell(taskOf(r.u,k,p)).replace('>Review<','>Review target<')}</div></td></tr>`).join('')}</tbody></table></div></section>`;
    if(k==='bulanan'){S.month=p;h+=vTargetMgr()}
  }
  if(S.mgr)h+=kpiHtml();h+=evBtn();
  const rp=S.perf.reports.slice().sort((a,b)=>a.at<b.at?1:-1);
  h+=`<section class="sec"><h2>${S.own?'Laporan dari Manajer':'Laporan terkirim ke Owner'}</h2>${rp.length?rp.slice(0,10).map((r,i)=>{const key='rep:'+r.k+r.p;return `<details class="lv" data-key="${key}" ${(key in S.open?S.open[key]:S.own&&i===0)?'open':''}><summary><span>${PK[r.k]} · ${esc(pLabel(r.k,r.p))}</span><span class="chip ${r.late?'c-bad':'c-ok'}">${r.late?'Terlambat':'Tepat waktu'}</span></summary><div style="padding:12px 14px">${repTable(r.rows)}${r.note?`<p>Catatan Manajer: ${esc(r.note)}</p>`:''}<p class="small muted">Dikirim ${esc(r.by)}, ${fdate(r.at.replace(' ','T'))}</p></div></details>`}).join(''):'<div class="empty">Belum ada laporan.</div>'}</section>`;
  return h;
}
function repTable(rows){
  const tot=rows.reduce((a,r)=>a+r.tot,0),tg=rows.reduce((a,r)=>a+r.tgt,0);
  return `<p><b>Tim: ${tot} dari ${tg} pcs</b> · ${rows.filter(r=>r.tot>=r.tgt).length} dari ${rows.length} karyawan capai target</p><div class="scroll"><table class="stack"><thead><tr><th>Nama</th><th>Capaian</th><th>Level</th><th>Hasil review</th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(r.n)}</b></td><td>${r.tot} dari ${r.tgt} pcs <span class="chip ${r.tot>=r.tgt?'c-ok':r.d?'c-bad':'c-none'}">${r.tot>=r.tgt?'Tercapai':r.d?'Kurang '+(r.tgt-r.tot):'Tidak diisi'}</span></td><td>${esc(LVNAME[r.l])}${r.code?`<div class="small muted">${golName(r.code)}${r.target?`, target ${fdate(r.target)}`:', masa kerja belum diisi'}</div>`:''}</td><td class="small">${r.act?`<b>${esc(r.why)}</b>. ${esc(r.act)}`:''}</td></tr>`).join('')}</tbody></table></div>`;
}
function revList(uid){
  const a=S.perf.reviews.filter(r=>r.uid===uid).sort((x,y)=>x.at<y.at?1:-1).slice(0,5);
  return `<section class="sec"><h2>Review dari Manajer</h2>${a.length?`<div class="cards">${a.map(r=>`<div class="card"><div class="hd"><h3>${PK[r.k]} · ${esc(pLabel(r.k,r.p))}</h3><span class="chip c-bad">${r.tot} dari ${r.tgt} ${unit(r.k)}</span></div><div>${esc(r.act)}</div><div class="small muted">Penyebab: ${esc(r.why)} · ${esc(r.by)}, ${fdate(r.at.slice(0,10))}</div></div>`).join('')}</div>`:'<div class="empty">Belum ada review.</div>'}</section>`;
}
function perfMine(){
  const l=S.perf.lv[S.me];
  return `<section class="sec"><h2>Performa saya</h2><div class="catgrid">${['harian','mingguan','bulanan'].map(k=>{const x=pSum(S.me,k,pNow(k));return `<div class="panel"><h3>${{harian:'Hari ini',mingguan:'Minggu ini',bulanan:'Bulan ini'}[k]}</h3><p>${x.tot} dari ${x.tgt} pcs</p>${pBar(x.tot,x.tgt)}<p style="margin-bottom:0">${pChip(x,k)}</p></div>`}).join('')}${l?`<div class="panel"><h3>Level</h3><p>${l.code?`${golName(l.code)}${l.target?`, target lulus ${fdate(l.target)}`:''}`:'Semua golongan selesai'}</p><p style="margin-bottom:0">${lvStat(l)}</p></div>`:''}</div></section>`+revList(S.me);
}
function openDlg(h){$('#dlg').innerHTML=h;$('#ov').hidden=false;$('#ov').scrollTop=0;document.body.classList.add('lock');setTimeout(()=>$('#dlg button')?.focus(),0)}
function openReview(t){
  if(!t)return;R={t};const ds=t.k==='level'?[]:pSum(t.uid,t.k,t.p).ds.sort((a,b)=>a.date<b.date?-1:1);
  openDlg(`<div class="ghd"><h2 style="margin:0">Review ${esc(nm(t.uid))}</h2><button data-r="close">Tutup</button></div><p>${PK[t.k]} · ${esc(pLabel(t.k,t.p))}: <b>${t.tot} dari ${t.tgt} ${unit(t.k)}</b></p>${ds.length&&t.k!=='harian'?`<p class="small muted">${ds.map(d=>fdate(d.date).replace(/ \d{4}$/,'')+': '+d.qty).join(' · ')}</p>`:''}<label class="f" for="rvWhy">Penyebab</label><select id="rvWhy"><option value="">Pilih penyebab</option>${S.perf.sebab.map(x=>`<option>${esc(x)}</option>`).join('')}</select><label class="f" for="rvAct" style="margin-top:14px">Hasil review dan tindak lanjut</label><textarea id="rvAct" maxlength="500" placeholder="Misalnya: mulai besok dahulukan order express, dicek lagi hari Jumat"></textarea><div class="gfoot"><div class="small muted">Karyawan dan Owner bisa membaca review ini.</div><button class="pri" data-r="review">Simpan review</button></div>`);
}
function openReport(t){
  if(!t)return;R={t};
  const rows=staffIds().map(u=>{const x=pSum(u,t.k,t.p),r=S.perf.reviews.find(v=>v.uid===u&&v.k===t.k&&v.p===t.p)||{},l=S.perf.lv[u]||{l:0};return{n:nm(u),tot:x.tot,tgt:x.tgt,d:x.n,why:r.why,act:r.act,l:l.l,code:l.code,target:l.target}});
  openDlg(`<div class="ghd"><h2 style="margin:0">Laporan ${PK[t.k].toLowerCase()} · ${esc(pLabel(t.k,t.p))}</h2><button data-r="close">Tutup</button></div>${repTable(rows)}<label class="f" for="rpNote" style="margin-top:14px">Catatan untuk Owner (opsional)</label><textarea id="rpNote" maxlength="1000"></textarea><div class="gfoot"><div class="small muted">Angka terisi otomatis dari data.</div><button class="pri" data-r="report">Kirim ke Owner</button></div>`);
}
$('#dlg').addEventListener('click',async e=>{
  const b=e.target.closest('[data-r]');if(!b||!R)return;const a=b.dataset.r,t=R.t,d=R.d,x=R.x;
  if(a==='close'){closeG();return}
  const lbl=b.textContent;b.disabled=true;b.textContent='Menyimpan…';
  try{
    if(x)await call('api_expressCheck',S.auth,{id:x.id,ok:a==='acc',note:$('#ckNote').value});
    else if(d)await call('api_check',S.auth,{id:d.id,qty:d.qty,isi:d.isi||'',ok:a==='acc',note:$('#ckNote').value});
    else if(a==='review')await call('api_review',S.auth,{uid:t.uid,k:t.k,p:t.p,why:$('#rvWhy').value,act:$('#rvAct').value});
    else await call('api_report',S.auth,{k:t.k,p:t.p,note:$('#rpNote').value});
    toast(x?(a==='acc'?'Nota sudah dicek.':'Nota ditolak.'):d?(a==='acc'?'Sudah di-ACC.':'Permintaan perbaikan terkirim ke karyawan.'):a==='review'?'Review tersimpan.':'Laporan terkirim ke Owner.');closeG();await load();
  }catch(err){toast(msg(err));b.disabled=false;b.textContent=lbl}
});

// ---- gaji ----
const PAYC=[['pokok','Gaji pokok','hari dari 30'],['absen','Absen (kehadiran)','hari'],['makan','Uang makan','hari'],['lembur','Uang lembur','jam'],['makanLembur','Uang makan lembur','kali'],['libur','Lembur hari besar nasional','hari']];
let P=null;
const payAmt=(k,r,q)=>Math.round(num(r)*num(q)/(k==='pokok'?30:1)); // gaji pokok sebulan dihitung per 30 hari
const SKILL_RP={gol:50000,level:50000};
// Tunjangan jabatan per bulan menurut level tertinggi yang lulus (indeks = level). Harus sama dengan Code.gs
const JABATAN_RP=[0,0,150000,300000];
// golongan dan level yang lulus sampai akhir bulan m, berurutan dari 1A
function skillOf(uid,m){const last={};for(const r of S.res)if(r.uid===uid&&String(r.date).slice(0,7)<=m&&(!last[r.item]||r.ts>last[r.item].ts))last[r.item]=r;let g=0;while(g<GOLS.length&&GOLS[g].its.every(i=>i.auto||(last[i.id]&&last[i.id].score>=3)))g++;const l=Math.floor(g/3);return{g,l,rg:SKILL_RP.gol,rl:SKILL_RP.level,j:JABATAN_RP[l]}}
const skillSum=k=>k?k.g*k.rg+k.l*k.rl+num(k.j):0;
const jabNote=k=>k.l>=2?'Lulus Level '+k.l:'Mulai Level 2';
const skillGols=k=>GOLS.slice(0,k.g).map(g=>g.code).join(', ');
function skillTable(k){
  const tr=(a,ok,r,b)=>`<tr><td>${b?'<b>'+a+'</b>':a}</td><td>${ok?'<span class="chip c-ok">Lulus</span>':'<span class="chip c-none">Belum</span>'}</td><td style="text-align:right;white-space:nowrap">${rupiah(ok?r:0)}</td></tr>`;
  return `<div class="scroll"><table><tbody>${GOLS.map((g,i)=>tr(esc(g.cat),i<k.g,k.rg)+(i%3===2?tr('Tunjangan Level '+g.lv,(i+1)/3<=k.l,k.rl,true):'')).join('')}<tr><td><b>Tunjangan jabatan</b><div class="small muted">Level 2 ${rupiah(JABATAN_RP[2])}, Level 3 ${rupiah(JABATAN_RP[3])}. Dibayar satu, sesuai level tertinggi.</div></td><td>${jabNote(k)}</td><td style="text-align:right;white-space:nowrap"><b>${rupiah(num(k.j))}</b></td></tr><tr><td><b>Total tunjangan</b></td><td></td><td style="text-align:right;white-space:nowrap"><b>${rupiah(skillSum(k))}</b></td></tr></tbody></table></div>`;
}
const num=v=>{const n=Number(String(v??'').replace(',','.'));return n>=0?n:0};
function mySlips(){return S.pay.slips.filter(s=>s.uid===S.me&&s.status==='final').sort((a,b)=>a.month<b.month?1:-1)}
function payStaff(){return S.staff.filter(s=>s.active!==false&&(s.role==='Karyawan'||(S.own&&s.role==='Manajer'))).sort((a,b)=>a.name.localeCompare(b.name))}
function rateOf(uid){return S.pay.rates.find(r=>r.uid===uid)}
function slipOf(uid,m){return S.pay.slips.find(s=>s.uid===uid&&s.month===m)}
function payMonths(){const t=tdy().slice(0,7);const d=parseYmd(t+'-01');d.setMonth(d.getMonth()-1);return [...new Set([t,ymd(d).slice(0,7),...S.pay.slips.map(s=>s.month)])].sort().reverse()}
// Tunjangan kehadiran per bulan: dibayar kalau libur tidak lebih dari maks. Harus sama dengan Code.gs
const HADIR={rp:100000,maks:4};
function hadirOf(n,m){const p=m.split('-').map(Number),min=new Date(p[0],p[1],0).getDate()-HADIR.maks;return{n:num(n),min,rp:num(n)>=min?HADIR.rp:0}}
const hadirNote=x=>`Masuk ${String(x.n).replace('.',',')} hari, syarat minimal ${x.min} hari`;
function payCalc(d,inc,sk,m,bl,ex,pt,due){const base=PAYC.reduce((a,c)=>a+payAmt(c[0],d.rate[c[0]],d.qty[c[0]]),0);const skill=skillSum(sk);const gross=base+inc+skill+hadirOf(d.qty.absen,m).rp+bl.rp+ex.rp-pt.tot+num(d.bonus);const lain=num(d.kasbon)+num(d.denda),kb=kbCap(due||[],gross-lain),cut=lain+kbSum(kb);return{kb,base,inc:inc+bl.rp+ex.rp-pt.tot,skill,gross,cut,net:gross-cut}}
// Kehadiran sebulan dari absensi dan menu Izin & SP, dihitung di server
const hdOf=(uid,m)=>(S.pay.auto&&S.pay.auto[uid]||{})[m];
const tgls=a=>a.map(d=>+d.slice(8)).join(', ');
const hdBeda=(d,x)=>x.pokok!==num(d.qty.pokok)||x.masuk!==num(d.qty.absen)||x.masuk!==num(d.qty.makan)||x.libur!==num(d.qty.libur);
function hdIsi(qty,x){qty.pokok=x.pokok;qty.absen=qty.makan=x.masuk;qty.libur=x.libur}
// Jumlah otomatis: absensi, Special day, izin, dan lembur yang di-ACC
function payAuto(uid,m){const l=lbOf(uid,m),q={lembur:l.jam,makanLembur:l.makan},x=hdOf(uid,m);if(x)hdIsi(q,x);return q}
const hdNote=x=>[`Masuk ${x.masuk} hari`,...hdIz(x)].join(', ');
const hdIz=x=>[x.cuti&&`cuti ${x.cuti} hari`,x.izin&&`izin dibayar ${x.izin} hari`,x.sakit&&`sakit ${x.sakit} hari`,x.tb.length&&`izin tidak dibayar ${x.tb.length} hari (tanggal ${tgls(x.tb)})`,x.alpa.length&&`tanpa keterangan ${x.alpa.length} hari (tanggal ${tgls(x.alpa)})`].filter(Boolean);
// Di slip, tanpa keterangan hanya ditulis kalau Manajer memang memotongnya
const hdSlip=d=>hdIz({...d.iz,alpa:num(d.qty.pokok)<=d.iz.pokok?d.iz.alpa:[]}).join(', ');
function hdBox(){
  const x=hdOf(P.uid,P.m);if(!x)return'';const n=x.tb.length+x.alpa.length,l=[];
  if(!x.penuh)l.push(x.mulai?`Absensi di aplikasi baru dipakai sejak ${fdate(x.mulai)}, jadi hari kerja sebelum itu belum terhitung. Tambahkan sendiri kalau perlu.`:'Belum ada absensi di aplikasi, jadi hari absen dan uang makan masih 0.');
  if(n)l.push(`<b>Gaji pokok dipotong ${n} hari dari 30.</b>${x.alpa.length?' Tanyakan dulu soal hari tanpa keterangan, siapa tahu karyawannya masuk tetapi lupa absen.':''}`);
  if(x.tanpa.length)l.push(`<b>Sakit tanpa surat dokter ${x.tanpa.length} hari</b> (tanggal ${tgls(x.tanpa)}) belum dipotong. <button class="lnk" data-p="tanpa">Potong ${x.tanpa.length} hari</button>`);
  if(x.wait.length)l.push(`<b>Pengajuan untuk ${x.wait.length} hari belum dijawab</b> (tanggal ${tgls(x.wait)}). Jawab dulu di menu Izin & SP.`);
  return `<div class="gitem" id="pHd"><div class="cl1"><b>Kehadiran ${monthLabel(P.m)}</b></div><div class="small">${hdNote(x)}.</div>${l.map(t=>`<div class="small muted">${t}</div>`).join('')}${hdBeda(P.d,x)?'<div class="small muted">Angka di bawah berbeda dari catatan ini. <button class="lnk" data-p="hd">Pakai angka ini</button></div>':''}</div>`;
}
function payDraft(uid,m){
  const s=slipOf(uid,m),r=rateOf(uid);
  if(s){
    // Draf mengikuti absensi terbaru, kecuali angka yang sudah diubah Manajer
    const qty={...s.d.qty},rate=PAYC.some(c=>num(s.d.rate[c[0]]))?{...s.d.rate}:{...((r&&r.rate)||{})},o=s.d.auto||{},q=payAuto(uid,m);if(s.status!=='final')for(const k in q)if(o[k]!==undefined&&num(o[k])===num(qty[k]))qty[k]=q[k];
    return{rate,qty,bonus:s.d.bonus||0,bonusNote:s.d.bonusNote||'',kasbon:s.d.kasbon||0,denda:s.d.denda||0,note:s.d.note||''}}
  const rate={},qty={};for(const c of PAYC){rate[c[0]]=(r&&r.rate[c[0]])||0;qty[c[0]]=0}qty.pokok=30;Object.assign(qty,payAuto(uid,m));
  return{rate,qty,bonus:0,bonusNote:'',kasbon:0,denda:0,note:''};
}
function incOf(uid,m){const s=slipOf(uid,m);return s&&s.status==='final'?s.incentive:monthSum(uid,m).bonus}
function slipHtml(s){
  const d=s.d;const line=(a,b,c)=>`<tr><td>${a}</td><td class="small">${b}</td><td style="text-align:right;white-space:nowrap">${c}</td></tr>`;
  let h='<div class="scroll"><table><tbody>';
  for(const c of PAYC){const q=num(d.qty[c[0]]),r=num(d.rate[c[0]]);if(q&&r)h+=line(c[1],rupiah(r)+(c[0]==='pokok'?' · ':' × ')+String(q).replace('.',',')+' '+c[2],rupiah(payAmt(c[0],r,q)))}
  h+=line('Insentif target harian',`di atas ${TARGET} pcs per hari`,rupiah(s.incentive));
  if(d.bulan)h+=line('Insentif bulanan',bulanNote(d.bulan),rupiah(d.bulan.rp));
  if(d.express)h+=line('Insentif express',esc(expNote(d.express)),rupiah(d.express.rp));
  if(d.pot&&d.pot.tot)h+=line('Potongan insentif',potKet(d.pot),'− '+rupiah(d.pot.tot));
  if(d.skill){h+=line('Tunjangan skill golongan',`${d.skill.g} golongan × ${rupiah(d.skill.rg)}${d.skill.g?' ('+skillGols(d.skill)+')':''}`,rupiah(d.skill.g*d.skill.rg));h+=line('Tunjangan level',`${d.skill.l} level × ${rupiah(d.skill.rl)}`,rupiah(d.skill.l*d.skill.rl));if(d.skill.j!==undefined)h+=line('Tunjangan jabatan',jabNote(d.skill),rupiah(d.skill.j))}
  if(d.iz&&hdSlip(d))h+=line('Izin, cuti, sakit',hdSlip(d),'');
  if(d.hadir)h+=line('Tunjangan kehadiran',hadirNote(d.hadir),rupiah(d.hadir.rp));
  if(d.bonus)h+=line('Bonus lain',esc(d.bonusNote||''),rupiah(d.bonus));
  h+=line('<b>Gaji kotor</b>','','<b>'+rupiah(s.gross)+'</b>');
  for(const x of d.kb||[])h+=line('Kasbon '+fdate(x.tgl),kbKe(x)+', sisa '+rupiah(x.sisa),'− '+rupiah(x.rp));
  if(d.kasbon)h+=line((d.kb||[]).length?'Kasbon lain':'Kasbon','','− '+rupiah(d.kasbon));
  if(d.denda)h+=line('Denda','','− '+rupiah(d.denda));
  h+=line('<b>Gaji bersih</b>','','<b>'+rupiah(s.net)+'</b>');
  return h+'</tbody></table></div>'+(d.note?`<p class="small muted">Catatan: ${esc(d.note)}</p>`:'');
}
function slipList(){return mySlips().map((s,i)=>`<details class="lv" data-key="slip:${s.month}" ${('slip:'+s.month in S.open?S.open['slip:'+s.month]:i===0)?'open':''}><summary><span>${monthLabel(s.month)}</span><span>${rupiah(s.net)}</span></summary><div style="padding:8px 14px 14px">${slipHtml(s)}</div></details>`).join('')}
function vPayMine(){
  const m=tdy().slice(0,7),b=monthSum(S.me,m).bonus,has=mySlips(),k=skillOf(S.me,m);
  return `<section class="sec"><h2>Gaji saya</h2><p><button data-act="go" data-to="info">Lihat panduan tunjangan</button></p><div class="tiles"><div class="tile"><b>${rupiah(b)}</b><span>Insentif target harian ${monthLabel(m)} sejauh ini</span></div><div class="tile"><b>${rupiah(bulanOf(S.me,m).rp)}</b><span>Insentif bulanan, ${bulanOf(S.me,m).n} pcs dari target ${bulanTgt(m)} pcs</span></div><div class="tile"><b>${rupiah(expOf(S.me,m).rp)}</b><span>Insentif express, ${expOf(S.me,m).q} pcs</span></div>${(x=>x.tot?`<div class="tile"><b>− ${rupiah(x.tot)}</b><span>Potongan insentif karena ${potKet(x)}</span></div>`:'')(potOf(S.me,m))}<div class="tile"><b>${rupiah(lbOf(S.me,m).rp)}</b><span>Upah lembur, ${lbOf(S.me,m).jam} jam</span></div><div class="tile"><b>${rupiah(skillSum(k))}</b><span>Tunjangan skill dan jabatan ${monthLabel(m)}</span></div></div><details class="lv" data-key="skill" ${S.open.skill?'open':''}><summary><span>Rincian tunjangan skill dan jabatan</span><span>${rupiah(skillSum(k))}</span></summary><div style="padding:8px 14px 14px">${skillTable(k)}</div></details><p class="small muted">Tunjangan kehadiran ${rupiah(HADIR.rp)} dibayar kalau libur maksimal ${HADIR.maks} kali dalam sebulan.</p>${has.length?slipList():'<div class="empty">Belum ada slip gaji. Slip muncul di sini setelah difinalkan Manajer atau Owner.</div>'}</section>`;
}
const pinLock=()=>`<section class="sec"><h2>Ganti PIN dulu</h2><div class="panel" style="max-width:480px"><p>Akun ini masih memakai PIN awal yang mudah ditebak. Ganti PIN untuk membuka data gaji dan kasbon.</p><label class="f" for="myPin">PIN baru (4–8 angka)</label><input id="myPin" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password"><div style="margin-top:14px"><button class="acc" data-act="paypin">Ganti PIN</button></div></div></section>`;
function vPayMgr(){
  if(S.pay.lock)return pinLock();
  const ms=payMonths(),m=ms.includes(S.payMonth)?S.payMonth:ms[0];S.payMonth=m;
  const all=payStaff(),on=all.filter(s=>rateOf(s.id)?.on||slipOf(s.id,m));
  const rows=on.map(s=>{const sl=slipOf(s.id,m);const c=sl&&sl.status==='final'?{inc:sl.incentive+(sl.d.bulan?sl.d.bulan.rp:0)+(sl.d.express?sl.d.express.rp:0)-(sl.d.pot?sl.d.pot.tot:0),skill:skillSum(sl.d.skill),gross:sl.gross,cut:sl.cut,net:sl.net}:payCalc(payDraft(s.id,m),incOf(s.id,m),skillOf(s.id,m),m,bulanOf(s.id,m),expOf(s.id,m),potOf(s.id,m),kbDue(s.id,m));return{s,sl,c}});
  const done=rows.filter(r=>r.sl);const sum=k=>done.reduce((a,r)=>a+r.c[k],0);
  let h=`<section class="sec"><h2>Gaji · ${monthLabel(m)}</h2><div style="margin-bottom:14px"><label class="f" for="pmSel">Bulan</label><select id="pmSel" style="max-width:240px">${ms.map(x=>`<option value="${x}" ${x===m?'selected':''}>${monthLabel(x)}</option>`).join('')}</select></div>`;
  h+=`<div class="tiles">${[['Total gaji bersih',rupiah(sum('net'))],['Termasuk insentif',rupiah(sum('inc'))],['Termasuk tunjangan skill dan jabatan',rupiah(sum('skill'))],['Sudah dihitung',done.length+' dari '+rows.length]].map(x=>`<div class="tile"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>`;
  h+=rows.length?`<div class="scroll"><table class="stack"><thead><tr><th>Nama</th><th>Insentif</th><th>Tunjangan skill dan jabatan</th><th>Gaji kotor</th><th>Potongan</th><th>Gaji bersih</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(r.s.name)}</b></td><td>${rupiah(r.c.inc)}</td><td>${rupiah(r.c.skill)}</td><td>${r.sl?rupiah(r.c.gross):'–'}</td><td>${r.sl?rupiah(r.c.cut):'–'}</td><td><b>${r.sl?rupiah(r.c.net):'–'}</b></td><td>${r.sl?(r.sl.status==='final'?'<span class="chip c-ok">Final</span>':'<span class="chip c-wait">Draf</span>'):'<span class="chip c-none">Belum dihitung</span>'}</td><td><button data-act="payopen" data-uid="${esc(r.s.id)}">${r.sl&&r.sl.status==='final'?'Lihat slip':'Hitung'}</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Belum ada karyawan yang dipilih. Centang di daftar bawah.</div>';
  h+=`</section><section class="sec"><h2>Karyawan yang dihitung gajinya</h2><p class="small muted">Hanya yang dicentang yang masuk hitungan gaji.</p><div class="catgrid">${all.map(s=>`<label class="chk panel" style="padding:12px"><input type="checkbox" data-paypick="${esc(s.id)}" ${rateOf(s.id)?.on?'checked':''}> ${esc(s.name)}${s.role!=='Karyawan'?' ('+esc(s.role)+')':''}</label>`).join('')}</div></section>`;
  {const l=kbUrut(KB().rows.filter(kbSisa));if(S.mgr&&l.length)h+=`<section class="sec"><h2>Kasbon yang sedang berjalan</h2><p class="small muted">Disetujui Owner. Potongannya masuk otomatis saat gaji dihitung.</p>${kbTable(l,1)}</section>`}
  if(S.mgr&&mySlips().length)h+=`<section class="sec"><h2>Slip saya</h2>${slipList()}</section>`;
  return h;
}
async function payPick(t){t.disabled=true;try{await call('api_payPick',S.auth,t.dataset.paypick,t.checked);await load()}catch(e){toast(msg(e));t.checked=!t.checked;t.disabled=false}}
function openPay(uid){const m=S.payMonth;P={uid,m,d:payDraft(uid,m),inc:incOf(uid,m),sk:skillOf(uid,m),bl:bulanOf(uid,m),ex:expOf(uid,m),pt:potOf(uid,m),due:kbDue(uid,m)};drawPay();$('#ov').hidden=false;$('#ov').scrollTop=0;document.body.classList.add('lock');setTimeout(()=>$('#dlg button')?.focus(),0)}
function drawPay(){
  const s=slipOf(P.uid,P.m),d=P.d;let h=`<div class="ghd"><h2 style="margin:0">${esc(nm(P.uid))} · ${monthLabel(P.m)}</h2><button data-p="close">Tutup</button></div>`;
  if(s&&s.status==='final'){$('#dlg').innerHTML=h+slipHtml(s)+`<div class="gfoot"><div class="small muted">Slip final, terlihat oleh karyawan.</div><button data-p="reopen">Buka lagi untuk diubah</button></div>`;return}
  const inp=(k,v,l)=>`<div><label class="f" for="p-${k}">${l}</label><input id="p-${k}" data-pk="${k}" type="number" inputmode="decimal" min="0" step="any" value="${v||''}" placeholder="0"></div>`;
  const days=monthSum(P.uid,P.m).days;
  h+=`<p class="muted small">Tarif dan jumlah terisi otomatis dari absensi, jadwal, izin, dan lembur yang di-ACC. Ubah hanya kalau ada yang tidak sesuai. Karyawan yang mulai bekerja di tengah bulan: isi sendiri hari gaji pokok yang dibayar.</p>`;
  h+=hdBox();const x=hdOf(P.uid,P.m);
  for(const c of PAYC)h+=`<div class="gitem"><div class="cl1"><b>${c[1]}</b><span data-sub="${c[0]}"></span></div><div class="row" style="flex-wrap:nowrap">${inp('rate.'+c[0],d.rate[c[0]],'Tarif (Rp)')}${inp('qty.'+c[0],d.qty[c[0]],c[0]==='pokok'?'Dibayar (hari dari 30)':'Jumlah '+c[2])}</div>${c[0]==='lembur'?(l=>`<div class="small muted">Dari lembur yang di-ACC: ${l.jam} jam dan ${l.makan} kali uang makan.${l.open?` <b>${l.open} pengajuan lembur belum di-ACC.</b>`:''}${l.jam!==num(d.qty.lembur)||l.makan!==num(d.qty.makanLembur)?' <button class="lnk" data-p="lb">Pakai angka ini</button>':''}</div>`)(lbOf(P.uid,P.m)):''}${c[0]==='libur'?`<div class="small muted">Tarif per hari. Otomatis dari hari Special day di jadwal yang dihadiri karyawan${x?`: ${x.libur} hari`:''}.</div>`:(c[0]==='absen'||c[0]==='makan')&&x?`<div class="small muted">Otomatis dari absensi: ${x.masuk} hari masuk.</div>`:''}</div>`;
  h+=`<div class="gitem"><div class="cl1"><b>Insentif target harian</b><span>${rupiah(P.inc)}</span></div><div class="small muted">Otomatis dari ${days} hari yang diisi karyawan di Target Harian. ${(n=>n?`<b>${n} hari belum di-ACC.</b>`:'')(monthSum(P.uid,P.m).ds.filter(d=>d.st!=='acc').length)}</div></div>`;
  h+=`<div class="gitem"><div class="cl1"><b>Insentif bulanan</b><span>${rupiah(P.bl.rp)}</span></div><div class="small muted">Otomatis kalau total cucian sebulan di atas target. ${bulanNote(P.bl)}.</div></div>`;
  h+=`<div class="gitem"><div class="cl1"><b>Insentif express</b><span>${rupiah(P.ex.rp)}</span></div><div class="small muted">Otomatis dari nota yang diinput karyawan. ${esc(expNote(P.ex))}. ${P.ex.wait?`<b>${P.ex.wait} nota belum dicek.</b>`:''}</div></div>`;
  if(P.pt.tot)h+=`<div class="gitem"><div class="cl1"><b>Potongan insentif karena SP</b><span>− ${rupiah(P.pt.tot)}</span></div><div class="small muted">Otomatis selama SP berlaku: ${potKet(P.pt)}. Harian ${rupiah(P.pt.h)}, bulanan ${rupiah(P.pt.b)}, express ${rupiah(P.pt.e)}.</div></div>`;
  h+=`<div class="gitem"><div class="cl1"><b>Tunjangan skill dan jabatan</b><span>${rupiah(skillSum(P.sk))}</span></div><div class="small muted">Otomatis dari hasil tes: ${P.sk.g} golongan × ${rupiah(P.sk.rg)} + ${P.sk.l} level × ${rupiah(P.sk.rl)} + jabatan ${rupiah(P.sk.j)}.</div><details><summary class="small" style="cursor:pointer">Lihat rincian</summary>${skillTable(P.sk)}</details></div>`;
  h+=`<div class="gitem"><div class="cl1"><b>Tunjangan kehadiran</b><span id="pHadir"></span></div><div class="small muted">Otomatis dari jumlah hari absen, libur maksimal ${HADIR.maks} kali sebulan. <span id="pHadirN"></span>.</div></div>`;
  h+=`<div class="gitem"><b>Bonus lain</b><div class="row">${inp('bonus',d.bonus,'Nominal (Rp)')}<div><label class="f" for="p-bn">Keterangan</label><input id="p-bn" data-pk="bonusNote" maxlength="200" value="${esc(d.bonusNote)}"></div></div></div>`;
  if(P.due.length)h+=`<div class="gitem"><b>Kasbon yang disetujui Owner</b><div id="pKb"></div><div class="small muted">Otomatis dari menu Kasbon. Hanya Owner yang bisa mengubah angsurannya.</div></div>`;
  h+=`<div class="gitem"><b>Potongan lain</b><div class="row">${inp('kasbon',d.kasbon,'Kasbon di luar aplikasi (Rp)')}${inp('denda',d.denda,'Denda (Rp)')}</div></div><div class="gitem"><label class="f" for="p-n">Catatan di slip</label><input id="p-n" data-pk="note" maxlength="300" value="${esc(d.note)}"></div>`;
  h+=`<div class="gfoot"><div><div class="small muted" id="pSum"></div><b id="pNet" style="font-size:20px"></b></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button data-p="draft">Simpan draf</button><button class="pri" data-p="final">Finalkan slip</button></div></div>`;
  $('#dlg').innerHTML=h;paySums();
}
function paySums(){const c=payCalc(P.d,P.inc,P.sk,P.m,P.bl,P.ex,P.pt,P.due),hd=hadirOf(P.d.qty.absen,P.m);$('#pHadir').textContent=rupiah(hd.rp);$('#pHadirN').textContent=hadirNote(hd);for(const x of PAYC)$(`#dlg [data-sub="${x[0]}"]`).textContent=rupiah(payAmt(x[0],P.d.rate[x[0]],P.d.qty[x[0]]));if($('#pKb'))$('#pKb').innerHTML=P.due.map(x=>{const y=c.kb.find(k=>k.id===x.id);return `<div class="cl1"><span>Kasbon ${fdate(x.tgl)}, ${kbKe(x)}</span><span style="white-space:nowrap">− ${rupiah(y?y.rp:0)}</span></div><div class="small muted">Sisa setelah ini ${rupiah(y?y.sisa:x.sisa)}.${!y||y.rp<x.rp?' Gajinya tidak cukup, kekurangannya dipotong bulan berikutnya.':''}</div>`}).join('');$('#pSum').textContent=`Kotor ${rupiah(c.gross)} − potongan ${rupiah(c.cut)}`;$('#pNet').textContent='Bersih '+(c.net<0?'− '+rupiah(-c.net):rupiah(c.net))}
$('#dlg').addEventListener('input',e=>{const k=e.target.dataset.pk;if(!P||!k)return;const v=e.target.value,q=k.split('.');if(q[1])P.d[q[0]][q[1]]=num(v);else P.d[k]=['bonusNote','note'].includes(k)?v:num(v);paySums()});
$('#dlg').addEventListener('click',async e=>{
  const b=e.target.closest('[data-p]');if(!b||!P)return;const a=b.dataset.p;
  if(a==='close'){closeG();return}
  if(a==='hd'||a==='tanpa'){const x=hdOf(P.uid,P.m);if(a==='hd')hdIsi(P.d.qty,x);else P.d.qty.pokok=Math.max(0,x.pokok-x.tanpa.length);drawPay();return}
  if(a==='lb'){const l=lbOf(P.uid,P.m);P.d.qty.lembur=l.jam;P.d.qty.makanLembur=l.makan;drawPay();return}
  if(a==='final'&&b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Klik lagi, karyawan akan melihat slip';setTimeout(()=>{if(b.isConnected&&!b.disabled){b.dataset.sure='';b.textContent='Finalkan slip'}},5000);return}
  const lbl=b.textContent;b.disabled=true;
  try{
    if(a==='reopen')await call('api_payReopen',S.auth,P.uid,P.m);
    else await call('api_paySave',S.auth,{uid:P.uid,month:P.m,...P.d,auto:payAuto(P.uid,P.m),final:a==='final'});
    toast(a==='reopen'?'Slip dibuka lagi sebagai draf.':a==='final'?'Slip difinalkan.':'Draf tersimpan.');closeG();await load();
  }catch(err){toast(msg(err));b.disabled=false;b.textContent=lbl}
});

// ---- grading dialog ----
let G=null;
function closeG(){camOff();$('#ov').hidden=true;G=null;P=null;R=null;document.body.classList.remove('lock');render()}
function openGrade(uid,items,reqId){
  G={uid,reqId,items:items.filter(id=>BY[id]&&!BY[id].auto),sc:{},fatal:{},note:{}};
  drawGrade();$('#ov').hidden=false;$('#ov').scrollTop=0;document.body.classList.add('lock');setTimeout(()=>$('#dlg button')?.focus(),0);
}
function drawGrade(){
  let h=`<div class="ghd"><h2 style="margin:0">Nilai ${esc(nm(G.uid))}</h2><button data-g="close">Tutup</button></div><p class="muted small">Skor 3–4 = lulus. Centang pelanggaran fatal bila ada, skor otomatis 1.</p>`;
  for(const id of G.items){const i=BY[id];const f=!!G.fatal[id];const sc=f?1:G.sc[id];
    h+=`<div class="gitem"><div><b>${esc(i.t)}</b><div class="small muted">Dites: ${esc(i.test)}. Lulus jika: ${esc(i.std)}.</div></div><div class="scores" role="group" aria-label="Skor">${[1,2,3,4].map(n=>`<button class="s${n}" data-g="score" data-item="${id}" data-n="${n}" aria-pressed="${sc===n}" ${f?'disabled':''}>${n} · ${SCORE[n]}</button>`).join('')}</div><label class="chk"><input type="checkbox" data-g="fatal" data-item="${id}" ${f?'checked':''}> Ada pelanggaran fatal</label><input type="text" data-g="note" data-item="${id}" placeholder="Catatan: yang bagus atau yang kurang" value="${esc(G.note[id]||'')}"></div>`}
  const all=G.items.every(id=>G.fatal[id]||G.sc[id]);
  h+=`<div class="gfoot"><div class="small muted">${G.items.filter(id=>G.fatal[id]||G.sc[id]).length}/${G.items.length} dinilai</div><button class="pri" data-g="save" ${all?'':'disabled'}>Simpan penilaian</button></div>`;
  $('#dlg').innerHTML=h;
}
$('#dlg').addEventListener('click',async e=>{
  const b=e.target.closest('[data-g]');if(!b||!G)return;const g=b.dataset.g;
  if(g==='close'){closeG();return}
  if(g==='score'){G.sc[b.dataset.item]=+b.dataset.n;drawGrade();document.querySelector(`#dlg [data-g=score][data-item="${b.dataset.item}"][data-n="${b.dataset.n}"]`)?.focus();return}
  if(g==='fatal'){G.fatal[b.dataset.item]=b.checked;drawGrade();return}
  if(g==='save'){b.disabled=true;b.textContent='Menyimpan…';
    try{const list=G.items.map(id=>({item:id,score:G.fatal[id]?1:G.sc[id],note:(G.note[id]||'').trim().slice(0,300),fatal:!!G.fatal[id]}));
      await call('api_grade',S.auth,{uid:G.uid,reqId:G.reqId||'',list});
      const n=list.filter(x=>x.score>=3).length;toast(`Tersimpan: ${n} dari ${list.length} ceklis lulus.`);closeG();load();
    }catch(err){toast(msg(err));b.disabled=false;b.textContent='Simpan penilaian'}
  }
});
$('#dlg').addEventListener('input',e=>{const t=e.target;if(G&&t.dataset.g==='note')G.note[t.dataset.item]=t.value});
$('#dlg').addEventListener('change',e=>{const t=e.target;if(G&&t.dataset.g==='fatal'){G.fatal[t.dataset.item]=t.checked;drawGrade()}});
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov'){closeG()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#ov').hidden){closeG()}});

// ---- events ----
function updSubmit(){const b=$('#submit');if(b)b.disabled=!document.querySelector('#app .pick input:checked')}
$('#app').addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('details.lv'))S.open[d.dataset.key]=d.open},true);
$('#app').addEventListener('change',e=>{const t=e.target;
  if(t.dataset.hp){S.hp[t.dataset.hp]=t.value;if(t.dataset.hp==='u'){S.hp.sel.clear();render()}else{S.hp.u='';hpLoad()}return}
  if(t.dataset.hpc||t.dataset.hpall!==undefined){const s=S.hp.sel;for(const r of t.dataset.hpc?[{id:t.dataset.hpc}]:hpAda())t.checked?s.add(r.id):s.delete(r.id);render();return}
  if(t.id==='ppSel'){S.pp[S.pk]=t.value;render();return}if(t.id==='pmSel'){S.payMonth=t.value;render();return}if(t.dataset.paypick){payPick(t);return}if(t.id==='absDay'){if(t.value)S.absDay=t.value;render();return}if(t.id==='mSel'){S.month=t.value;render();return}if(t.dataset.dj){djSet(t);return}if(t.id==='dDay'){S.tday=t.value;S.dj=null;$('#dNote')?.remove();render();return}if(t.closest('.pick')){t.closest('.pick').classList.toggle('on',t.checked);updSubmit()}});
$('#app').addEventListener('input',e=>{if(e.target.dataset.dj==='q'){djSet(e.target);return}const k=e.target.dataset.sim;if(!k)return;S.sim[k]=Math.max(0,Math.min(k==='h'?31:100,parseInt(e.target.value,10)||0));$('#simOut').innerHTML=simOut()});
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.tab){S.tab=b.dataset.tab;S.detail=null}if(b.dataset.act==='logout'){logout();return}render();window.scrollTo(0,0)});
$('#app').addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='submit'){
    const items=[...document.querySelectorAll('#app .pick input:checked')].map(x=>x.value);if(!items.length)return;
    const pref=$('#pref').value||addDays(today(),1);const note=($('#rnote').value||'').trim().slice(0,500);
    b.disabled=true;b.textContent='Mengirim…';
    try{await call('api_submit',S.auth,{level:levelOf(S.me)+1,items,pref,note});
      document.querySelectorAll('#app .pick input:checked').forEach(x=>x.checked=false);if($('#rnote'))$('#rnote').value='';toast('Pengajuan terkirim ke Manajer.');await load()}
    catch(err){toast(msg(err));b.disabled=false;b.textContent='Kirim pengajuan'}
    return}
  if(b.id==='loginBtn'){doLogin(b);return}
  const a=b.dataset.act;if(!a)return;
  const r=S.req.find(x=>x.id===b.dataset.id);
  try{
    if(a==='sched'&&r){const v=$('#sc-'+CSS.escape(r.id)).value;if(!v){toast('Isi tanggal dan jam tes dulu.');return}b.disabled=true;await call('api_sched',S.auth,r.id,v);toast('Jadwal tersimpan.');load()}
    if(a==='cancel'&&r){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Klik lagi untuk yakin';setTimeout(()=>{if(b.isConnected){b.dataset.sure='';b.textContent=S.mgr?'Tolak':'Batalkan pengajuan'}},4000);return}b.disabled=true;await call('api_cancel',S.auth,r.id);toast('Pengajuan dibatalkan.');load()}
    if(a==='grade'&&r)openGrade(r.uid,r.items||[],r.id);
    if(a==='gradeone')openGrade(b.dataset.uid,[b.dataset.item],null);
    const sure=()=>{if(b.dataset.sure==='1')return true;b.dataset.sure='1';b.textContent='Klik lagi untuk yakin';setTimeout(()=>{if(b.isConnected){b.dataset.sure='';b.textContent=b.dataset.lbl||'Hapus'}},4000);return false};
    if(a==='go'){S.tab=b.dataset.to;S.detail=null;render();window.scrollTo(0,0)}
    if(a==='djadd'){S.dj.rows.push({j:'',q:'',p:''});djDraw();return}
    if(a==='djdel'){S.dj.rows.splice(+b.dataset.i,1);djDraw();return}
    if(a==='tdetail'){S.topen=S.topen===b.dataset.uid?null:b.dataset.uid;render()}
    if(a==='savedaily'){const er=djBad();if(er){toast(er);return}const qty=djSum(),hari=$('#dDay').value,isi=S.dj.rows.filter(r=>r.j).map(r=>({j:r.j,q:+r.q,p:r.p}));b.disabled=true;b.textContent='Menyimpan…';await call('api_daily',S.auth,{date:hari,isi,note:($('#dNote').value||'').trim()});S.dj=null;toast(qty>TARGET?`Tersimpan. Insentif hari itu ${potTx(bonusOf(qty,hari),S.me,hari)}.`:'Tersimpan.');await load();return}
    if(a==='hp'){hpBuka(b.dataset.k);window.scrollTo(0,0);return}
    if(a==='hpdel'){b.dataset.lbl=hpBtn();if(!sure())return;b.disabled=true;b.textContent='Menghapus…';const n=await call('api_hapus',S.auth,{k:S.hp.k,ids:[...S.hp.sel]});toast(n+' data dihapus.');await load();if(S.hp)await hpLoad();return}
    if(a==='hpback'){b.disabled=true;b.textContent='Mengembalikan…';try{await call('api_pulih',S.auth,b.dataset.id);toast('Data dikembalikan.');await load();if(S.hp)await hpLoad()}catch(x){toast(msg(x));b.disabled=false;b.textContent='Kembalikan'}return}
    if(a==='ordnew')openOrd();
    if(a==='orddo')openDo(b.dataset.id);
    if(a==='orddel'){if(!sure())return;b.disabled=true;await call('api_orderDel',S.auth,b.dataset.id);toast('Order dihapus.');await load()}
    if(a==='absen')openAbsen(b.dataset.k);
    if(a==='iztab'){S.tab='izin';S.izt=b.dataset.k;render();window.scrollTo(0,0)}
    if(a==='iznew')openIzin();
    if(a==='izcek')openIzCek(S.iz.rows.find(x=>x.id===b.dataset.id));
    if(a==='izfoto')openIzFoto(S.iz.rows.find(x=>x.id===b.dataset.id));
    if(a==='izsurat')openIzSurat(S.iz.rows.find(x=>x.id===b.dataset.id));
    if(a==='izdel'){if(!sure())return;b.disabled=true;await call('api_izinDel',S.auth,b.dataset.id);toast('Pengajuan dihapus.');await load()}
    if(a==='sptidak')openSpTidak(spSaran()[+b.dataset.i]);
    if(a==='spnew')openSpNew(b.dataset.i?spSaran()[+b.dataset.i]:null);
    if(a==='spfoto')openSpFoto(S.iz.sp.find(x=>x.id===b.dataset.id));
    if(a==='spbuka')openSp(S.iz.sp.find(x=>x.id===b.dataset.id));
    if(a==='jdgo'){S.tab='jadwal';S.detail=null;S.jw=b.dataset.w;S.jf=null;render();window.scrollTo(0,0)}
    if(a==='jdw'){if(S.jf&&S.jf.dirty&&!sure())return;S.jf=null;S.jw=b.dataset.w;render()}
    if(a==='eval')openEval();
    if(a==='jdask')openJdAsk(b.dataset.d);
    if(a==='jdcek')openJdCek(S.jd.req.find(x=>x.id===b.dataset.id));
    if(a==='jddel'){if(!sure())return;b.disabled=true;await call('api_jadwalMintaDel',S.auth,b.dataset.id);toast('Permintaan dibatalkan.');await load()}
    if(a==='jdcopy'){const p=jdW(addDays(S.jf.w,-7));for(const u of staffIds())if(p.isi[u])S.jf.isi[u]=p.isi[u].map(v=>spHr([v]).length?'':v);S.jf.dirty=true;render();if(staffIds().some(u=>spHr(p.isi[u]||[]).length))toast('Jam Special day tidak ikut disalin. Isi hari yang masih kosong.')}
    if(a==='jdsave')await jdSave(b);
    if(a==='kbnew')openKbNew();
    if(a==='kbcek')openKbCek(KB().rows.find(x=>x.id===b.dataset.id));
    if(a==='kbdel'){if(!sure())return;b.disabled=true;await call('api_kasbonDel',S.auth,b.dataset.id);toast('Pengajuan dibatalkan.');await load();return}
    if(a==='lbnew')openLbNew(S.lb.rows.find(x=>x.id===b.dataset.id));
    if(a==='lbcek')openLbCek(S.lb.rows.find(x=>x.id===b.dataset.id));
    if(a==='lbdel'){if(!sure())return;b.disabled=true;await call('api_lemburDel',S.auth,b.dataset.id);toast('Pengajuan lembur dihapus.');await load()}
    if(a==='absfoto')openFoto(S.abs.rows.find(x=>x.id===b.dataset.id));
    if(a==='expcek')openExp(S.exp.rows.find(x=>x.id===b.dataset.id));
    if(a==='pk'){S.pk=b.dataset.k;render()}
    if(a==='check')openCheck(S.daily.find(x=>x.id===b.dataset.id));
    if(a==='cekday'){S.pk='harian';S.pp.harian=b.dataset.p;render();$('#perfSec').scrollIntoView()}
    if(a==='fixday'){S.tab='target';S.tday=b.dataset.p;S.dj=null;$('#dNote')?.remove();render();window.scrollTo(0,0)}
    if(a==='wall'){S.wall=true;render()}
    if(a==='review')openReview(taskOf(b.dataset.uid,b.dataset.k,b.dataset.p));
    if(a==='report')openReport(S.perf.reps.find(x=>x.k===b.dataset.k&&x.p===b.dataset.p));
    if(a==='payopen')openPay(b.dataset.uid);
    if(a==='paypin'){const pin=$('#myPin').value.trim();if(!/^\d{4,8}$/.test(pin)){toast('PIN harus 4–8 angka.');return}b.disabled=true;await call('api_myPin',S.auth,pin);S.auth={id:S.auth.id,pin};try{localStorage.setItem(KEY,JSON.stringify(S.auth))}catch(e){}toast('PIN diganti.');await load();return}
    if(a==='detail'){S.detail=b.dataset.uid;render();window.scrollTo(0,0)}
    if(a==='back'){S.detail=null;render()}
    if(a==='logout')logout();
    if(a==='addstaff'){const name=$('#nName').value.trim(),pin=$('#nPin').value.trim(),role=$('#nRole').value,start=$('#nStart').value;if(role==='Karyawan'&&!start){toast('Isi tanggal mulai kerja.');return}if(!name||!/^\d{4,8}$/.test(pin)){toast('Isi nama dan PIN 4–8 angka.');return}b.disabled=true;await call('api_addStaff',S.auth,{name,pin,role,start});$('#nStart').value='';$('#nName').value='';$('#nPin').value='';toast(name+' ditambahkan.');await load();b.disabled=false}
    if(a==='setstart'){const start=$('#sStart').value;if(!start){toast('Isi tanggal mulai kerja.');return}b.disabled=true;await call('api_updateStaff',S.auth,{id:b.dataset.uid,start});toast('Masa kerja tersimpan.');await load();return}
    if(a==='setpin'){const pin=$('#rPin').value.trim();if(!/^\d{4,8}$/.test(pin)){toast('PIN harus 4–8 angka.');return}b.disabled=true;await call('api_updateStaff',S.auth,{id:b.dataset.uid,pin});$('#rPin').value='';toast('PIN diganti.');b.disabled=false}
    if(a==='expdel'){if(!sure())return;b.disabled=true;await call('api_expressDel',S.auth,b.dataset.id);toast('Nota dihapus.');await load()}
    if(a==='delres'){if(!sure())return;b.disabled=true;await call('api_remove',S.auth,{kind:'result',id:b.dataset.id});toast('Data tes dihapus.');await load()}
    if(a==='resetemp'){if(!sure())return;b.disabled=true;const n=await call('api_remove',S.auth,{kind:'staffData',uid:b.dataset.uid});toast(n?'Data tes '+nm(b.dataset.uid)+' direset.':'Tidak ada data untuk dihapus.');await load()}
    if(a==='delemp'){if(!sure())return;b.disabled=true;const who=nm(b.dataset.uid);await call('api_remove',S.auth,{kind:'staff',uid:b.dataset.uid});S.detail=null;toast(who+' dihapus.');await load()}
    if(a==='resetall'){const v=($('#rAll').value||'').trim();if(v!=='RESET'){toast('Ketik RESET dulu untuk konfirmasi.');return}b.disabled=true;const n=await call('api_remove',S.auth,{kind:'all',confirm:v});$('#rAll').value='';toast(n?'Semua data tes direset.':'Tidak ada data untuk dihapus.');await load();b.disabled=false}
    if(a==='deact'){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Klik lagi untuk yakin';setTimeout(()=>{if(b.isConnected){b.dataset.sure='';b.textContent='Nonaktifkan'}},4000);return}b.disabled=true;await call('api_updateStaff',S.auth,{id:b.dataset.uid,active:false});S.detail=null;toast('Akun dinonaktifkan.');await load()}
  }catch(err){toast(msg(err));b.disabled=false}
});

// ---- laporan evaluasi: pengguna, Manajer, dan aplikasi ----
const evBtn=()=>`<section class="sec" id="evSec"><div class="panel"><h2>Laporan evaluasi</h2><p class="muted">Rangkuman pemakaian aplikasi, kinerja karyawan dan Manajer, serta kendala aplikasi${MODE==='trial'?' selama trial':''}.</p><button class="pri" data-act="eval">Buka laporan</button></div></section>`;
let V=null;
const EVP=()=>MODE==='trial'?[['semua','Seluruh masa trial']]:[['bulan','Bulan ini'],['7','7 hari terakhir'],['lalu','Bulan lalu'],['90','90 hari terakhir']];
function evRange(k){
  const t=tdy(),m=S.perf.cfg.mulai||t,z=MODE==='trial'&&t>=MULAI?addDays(MULAI,-1):t;let s=m,e=z;
  if(k==='7')s=addDays(t,-6);if(k==='90')s=addDays(t,-89);if(k==='bulan')s=t.slice(0,8)+'01';if(k==='lalu'){e=addDays(t.slice(0,8)+'01',-1);s=e.slice(0,8)+'01'}
  if(s<m)s=m;return e<s?{s:t,e:t,belum:k==='lalu'?'Belum ada data untuk bulan lalu. Yang tampil adalah hari ini.':`Aplikasi asli mulai dipakai ${fdate(MULAI)}. Laporan ini terisi mulai tanggal itu.`}:{s,e};
}
async function openEval(k){
  const p=k||EVP()[0][0],g=evRange(p),me=V={k:p,...g};
  openDlg('<div class="ghd"><h2 style="margin:0">Laporan evaluasi</h2><button data-v="close">Tutup</button></div><p class="muted">Menyiapkan laporan…</p>');
  try{me.x=await call('api_evaluasi',S.auth,{s:g.s,e:g.e})}catch(e){if(V===me){closeG();toast(msg(e))}return}
  if(V!==me||$('#ov').hidden)return;evHitung(me);evTampil();
}
const pct=(a,b)=>b?Math.round(a/b*100)+'%':'–',dtk=x=>x&&x.n?(x.tot/x.n/1000).toFixed(1).replace('.',',')+' detik':'–';
function evHitung(v){
  const {s,e,x}=v,IN=d=>d>=s&&d<=e,ids=staffIds(),days=[];for(let d=s;d<=e;d=addDays(d,1))days.push(d);
  v.emp=ids.map(u=>{
    const ab=S.abs.rows.filter(r=>r.uid===u&&IN(r.date)),lt=ab.filter(telat),dy=S.daily.filter(r=>r.uid===u&&IN(r.date)),ex=S.exp.rows.filter(r=>r.uid===u&&IN(r.date)),lg=x.user[u]||{hari:[],akhir:'',isi:0,gagal:0};
    const on=new Set([...lg.hari,...ab.map(r=>r.date),...dy.map(r=>r.at.slice(0,10)).filter(IN)]);
    return{u,n:nm(u),hari:on.size,akhir:lg.akhir,gagal:lg.gagal,masuk:ab.length,kosong:ab.filter(r=>r.date<tdy()&&!dayOf(u,r.date)).length,telat:lt.length,mnt:lt.reduce((a,r)=>a+telat(r),0),pulang:ab.filter(r=>!r.end&&r.date<tdy()).length,
      alpa:days.filter(d=>{const j=jdOf(u,d);return d<tdy()&&j&&j!=='L'&&!absOn(u,d)&&!S.iz.rows.some(r=>r.uid===u&&(r.st==='acc'||!r.st)&&r.k!=='ganti'&&r.s<=d&&r.e>=d)}).length,izin:days.filter(d=>izOn(u,d)).length,
      isi:dy.length,capai:dy.filter(r=>r.qty>=TARGET).length,pcs:dy.reduce((a,r)=>a+r.qty,0),exp:ex.filter(r=>r.st!=='tolak').reduce((a,r)=>a+r.qty,0),
      lembur:S.lb.rows.filter(r=>r.uid===u&&IN(r.date)&&r.st==='acc').reduce((a,r)=>a+r.min,0),sp:S.iz.sp.filter(r=>r.uid===u&&spIsSP(r)&&!r.off&&IN(r.d)).length,lv:LVNAME[levelOf(u)],gol:curGol(u)?golLabel(curGol(u)):'Selesai',lulus:S.res.filter(r=>r.uid===u&&r.score>=3&&IN(r.date)).length};
  });
  const tepat=a=>{const q=a.filter(t=>IN(t.due)&&(t.done||t.due<tdy()));return[q.filter(t=>t.done&&t.done<=t.due).length,q.length]};
  const mg=S.jd.weeks.filter(w=>w.at&&w.w>=S.jd.cfg.mulai&&IN(addDays(w.w,-1))),mt=jdDue().filter(d=>d.late&&IN(addDays(d.w,-1))).length;
  const nt=t=>t[1]?`${t[0]} dari ${t[1]} (${pct(...t)})`:'Belum ada yang jatuh tempo';
  v.mgr=[['ACC target dan review tepat waktu',nt(tepat([...S.perf.tasks,...chkRows().map(d=>({due:chkDue(d),done:d.st?d.cat.slice(0,10):''}))]))],['Laporan ke Owner tepat waktu',nt(tepat(S.perf.reps))],['Jadwal mingguan dikirim tepat waktu',nt([mg.filter(w=>!jdLate(w)).length,mg.length+mt])]];
  v.wait=[['Target harian belum di-ACC',chkRows().filter(d=>!d.st).length],['Pengerjaan express belum dicek',expWait().length],['Pengajuan lembur',lbWait().length],['Izin, cuti, dan sakit',izWait().length],['Permintaan ubah jadwal',jdWait().length],['Pengajuan tes level',S.req.filter(r=>ids.includes(r.uid)&&(r.status==='diajukan'||r.status==='dijadwalkan')).length]];
  const F=(n,a)=>[n,a.length,new Set(a.map(r=>r.uid).filter(u=>ids.includes(u))).size],mk=t=>ymd(new Date(t||0));
  v.fit=[F('Absensi selfie',S.abs.rows.filter(r=>IN(r.date))),F('Target harian',S.daily.filter(r=>IN(r.date))),[...F('Order express masuk',S.exp.ords.filter(o=>IN(o.rec.slice(0,10)))).slice(0,2),null],F('Pengerjaan express',S.exp.rows.filter(r=>IN(r.date))),F('Pengajuan lembur',S.lb.rows.filter(r=>IN(r.date))),F('Izin, cuti, dan sakit',S.iz.rows.filter(r=>IN(r.at?r.at.slice(0,10):r.s))),F('Permintaan ubah jadwal',S.jd.req.filter(r=>IN(r.at.slice(0,10)))),F('Pengajuan tes level',S.req.filter(r=>IN(mk(r.created)))),F('Hasil tes dinilai',S.res.filter(r=>IN(r.date)))];
  const U=Object.values(x.user),sis=x.galat.filter(g=>/^(SISTEM|HALAMAN): /.test(g.m)),pin=x.galat.filter(g=>/^AUTH:|PIN salah/.test(g.m)),tl=x.galat.filter(g=>!sis.includes(g)&&!pin.includes(g)),jml=a=>a.reduce((q,g)=>q+g.n,0);
  v.boss=S.staff.filter(q=>q.active!==false&&q.role==='Manajer').map(q=>q.id).concat(S.own?[S.me]:[]).filter((q,i,a)=>a.indexOf(q)===i).map(q=>({n:nm(q),...(x.user[q]||{hari:[],akhir:'',gagal:0})}));
  v.app=[['Input yang berhasil',U.reduce((a,u)=>a+u.isi,0)],['Input yang ditolak aplikasi',jml(tl)],['Salah PIN',jml(pin)],['Gangguan sistem',jml(sis)],['Rata-rata waktu server saat membuka',dtk(x.ms.buka)],['Rata-rata waktu server saat menyimpan',dtk(x.ms.isi)],['Data yang dihapus Manajer atau Owner',x.hapus]];
  v.err=[...sis.map(g=>['Gangguan',g]),...tl.map(g=>['Ditolak',g]),...pin.map(g=>['PIN',g])].map(([k,g])=>[k,g.m.replace(/^(SISTEM|HALAMAN|AUTH): /,''),g.n,g.u]);
  // Catatan otomatis
  const L=a=>a.map(q=>q.n).join(', '),c=[],E=v.emp,add=(a,t)=>{if(a.length)c.push(`${t}: ${L(a)}.`)};
  if(!E.length)c.push('Belum ada akun karyawan. Manajer perlu membuatnya di menu Karyawan.');
  add(E.filter(q=>!q.hari&&!(startOf(q.u)>tdy())),'Belum pernah memakai aplikasi di periode ini');add(E.filter(q=>q.hari&&!q.masuk),'Sudah membuka aplikasi tetapi belum pernah absen');add(E.filter(q=>q.kosong),'Ada hari masuk yang target hariannya tidak diisi');add(E.filter(q=>q.telat>=S.iz.cfg.telat),`Terlambat ${S.iz.cfg.telat} kali atau lebih`);add(E.filter(q=>q.alpa),'Dijadwalkan masuk tetapi tidak absen dan tidak ada izin');add(E.filter(q=>q.pulang),'Pernah lupa absen pulang');add(E.filter(q=>!startOf(q.u)),'Tanggal mulai kerja belum diisi Manajer');
  const w=v.wait.filter(q=>q[1]);if(w.length)c.push('Menunggu Manajer: '+w.map(q=>`${q[0][0].toLowerCase()+q[0].slice(1)} ${q[1]}`).join(', ')+'.');
  const no=v.fit.filter(q=>!q[1]).map(q=>q[0].toLowerCase());if(E.length&&no.length)c.push('Fitur yang belum dipakai di periode ini: '+no.join(', ')+'.');
  if(sis.length)c.push(`Ada ${jml(sis)} gangguan sistem. Kirim laporan ini ke pembuat aplikasi supaya diperiksa.`);if(tl[0]&&tl[0].n>=3)c.push(`Penolakan paling sering (${tl[0].n} kali): "${tl[0].m}"`);
  if(x.ms.buka&&x.ms.buka.tot/x.ms.buka.n>6000)c.push('Aplikasi terasa lambat saat dibuka, rata-rata lebih dari 6 detik di server.');
  v.cat=c.length?c:['Tidak ada yang perlu perhatian khusus di periode ini.'];
}
const evJam=t=>t?fdate(t.slice(0,10))+', '+jam(t)+' WIB':'Belum tercatat';
const evTab=(h,r)=>`<div class="scroll"><table class="stack"><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map((c,i)=>`<td>${i?esc(c):`<b>${esc(c)}</b>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function evTampil(){
  const v=V,E=v.emp,t=(f)=>E.reduce((a,q)=>a+q[f],0),per=v.s===v.e?fdate(v.s):fdate(v.s)+' – '+fdate(v.e);
  const h=(a,b='')=>`<section class="sec"><h3>${a}</h3>${b}</section>`,ada=E.length?'':'<div class="empty">Belum ada karyawan.</div>';
  openDlg(`<div class="lap"><div class="ghd noprint"><h2 style="margin:0">Laporan evaluasi</h2><button data-v="close">Tutup</button></div><div class="row noprint" style="margin:14px 0;align-items:end"><div><label class="f" for="evP">Periode</label><select id="evP">${EVP().map(([k,l])=>`<option value="${k}" ${k===v.k?'selected':''}>${l}</option>`).join('')}</select></div><button class="pri" data-v="print">Cetak atau simpan PDF</button><button data-v="xlsx">Unduh Excel</button></div>
<div class="lapj"><b>Laporan evaluasi Absensi &amp; Target Juragan Bilas</b><span>${MODE==='trial'?'Versi trial':'Aplikasi asli'} · ${per}</span><span class="small muted">Dibuat ${evJam(S.exp.now?wfm(nowW()):'')} oleh ${esc(nm(S.me))}</span></div>${v.belum?`<div class="note">${v.belum}</div>`:''}
${h('Yang perlu diperhatikan',`<ul>${v.cat.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`)}
${h('Ringkasan',tiles([['Karyawan memakai aplikasi',E.filter(q=>q.hari).length+' dari '+E.length],['Hari masuk tercatat',t('masuk')],['Absen tepat waktu',pct(t('masuk')-t('telat'),t('masuk'))],['Isian yang capai target',pct(t('capai'),t('isi'))],['Total cucian',t('pcs')+' pcs'],['Total express',t('exp')+' pcs']]))}
${h('1. Pemakaian oleh karyawan',ada||evTab(['Nama','Hari aktif','Terakhir membuka','Input ditolak'],E.map(q=>[q.n,q.hari,evJam(q.akhir),q.gagal])))}
${h('2. Kehadiran',ada||evTab(['Nama','Masuk','Terlambat','Tanpa keterangan','Izin','Lupa absen pulang'],E.map(q=>[q.n,q.masuk+' hari',q.telat?`${q.telat} kali, ${lama(q.mnt).trim()}`:'0',q.alpa+' hari',q.izin+' hari',q.pulang+' kali'])))}
${h('3. Hasil kerja',ada||evTab(['Nama','Target diisi','Capai target','Cucian','Express','Lembur','Level','SP'],E.map(q=>[q.n,q.isi+' hari',q.capai+' hari',q.pcs+' pcs',q.exp+' pcs',q.lembur?lama(q.lembur).trim():'0',q.lv+', '+q.gol,q.sp])))}
${h('4. Manajer dan Owner',evTab(['Tugas Manajer','Hasil'],v.mgr)+evTab(['Menunggu Manajer saat ini','Jumlah'],v.wait)+evTab(['Akun','Hari membuka','Terakhir membuka'],v.boss.map(q=>[q.n,q.hari.length,evJam(q.akhir)])))}
${h('5. Fitur aplikasi',evTab(['Fitur','Jumlah data','Dipakai oleh'],v.fit.map(q=>[q[0],q[1]||'Belum dipakai',q[2]===null?'–':`${q[2]} dari ${E.length} karyawan`])))}
${h('6. Kelancaran aplikasi',evTab(['Ukuran','Nilai'],v.app)+(v.err.length?evTab(['Pesan yang muncul ke pengguna','Jenis','Berapa kali','Orang'],v.err.map(q=>[q[1],q[0],q[2],q[3]])):'<p class="muted">Tidak ada pesan gagal yang tercatat.</p>'))}
<p class="small muted">Pemakaian dan kendala tercatat ${v.x.mulai?'sejak '+evJam(v.x.mulai):'mulai versi ini dipasang'}. Sebelum itu, hari aktif dihitung dari absen dan target harian saja. Isi gaji tidak ada di laporan ini.</p></div>`);
}
// File .xlsx dibuat langsung di browser: beberapa lembar, tanpa layanan luar
function xlsx(sheets){
  const te=new TextEncoder(),X=s=>String(s??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),col=i=>i>25?col(Math.floor(i/26)-1)+col(i%26):String.fromCharCode(65+i),H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',M='http://schemas.openxmlformats.org/',W=M+'spreadsheetml/2006/main',R=M+'officeDocument/2006/relationships',P=M+'package/2006/';
  const f=[['[Content_Types].xml',`${H}<Types xmlns="${P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
  ['_rels/.rels',`${H}<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
  ['xl/workbook.xml',`${H}<workbook xmlns="${W}" xmlns:r="${R}"><sheets>${sheets.map((s,i)=>`<sheet name="${X(s.n)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`],
  ['xl/_rels/workbook.xml.rels',`${H}<Relationships xmlns="${P}relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${R}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="${R}/styles" Target="styles.xml"/></Relationships>`],
  ['xl/styles.xml',`${H}<styleSheet xmlns="${W}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf xfId="0"/><xf fontId="1" applyFont="1" xfId="0"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
  ...sheets.map((s,i)=>[`xl/worksheets/sheet${i+1}.xml`,`${H}<worksheet xmlns="${W}"><cols>${Array.from({length:Math.max(...s.r.map(r=>r.length))},(_,c)=>`<col min="${c+1}" max="${c+1}" width="${Math.min(60,Math.max(...s.r.map(r=>String(r[c]??'').length))+3)}" customWidth="1"/>`).join('')}</cols><sheetData>${s.r.map((r,y)=>`<row r="${y+1}">${r.map((c,x)=>typeof c==='number'?`<c r="${col(x)}${y+1}"><v>${c}</v></c>`:`<c r="${col(x)}${y+1}" t="inlineStr"${y?'':' s="1"'}><is><t xml:space="preserve">${X(c)}</t></is></c>`).join('')}</row>`).join('')}</sheetData></worksheet>`])];
  const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^n>>>1:n>>>1;return n>>>0}),crc=b=>{let c=~0;for(const x of b)c=T[(c^x)&255]^c>>>8;return~c>>>0};
  const out=[],cd=[];let off=0;const rec=(n,a)=>{const d=new DataView(new ArrayBuffer(n));let p=0;for(const [z,v] of a){z===2?d.setUint16(p,v,true):d.setUint32(p,v,true);p+=z}return new Uint8Array(d.buffer)};
  for(const [n,t] of f){const N=te.encode(n),D=te.encode(t),c=[[2,20],[2,0],[2,0],[2,0],[2,33],[4,crc(D)],[4,D.length],[4,D.length],[2,N.length],[2,0]];out.push(rec(30,[[4,0x04034b50],...c]),N,D);cd.push(rec(46,[[4,0x02014b50],[2,20],...c,[2,0],[2,0],[2,0],[4,0],[4,off]]),N);off+=30+N.length+D.length}
  const L=cd.reduce((a,b)=>a+b.length,0);return new Blob([...out,...cd,rec(22,[[4,0x06054b50],[2,0],[2,0],[2,f.length],[2,f.length],[4,L],[4,off],[2,0]])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
function evUnduh(){
  const v=V,s=[{n:'Ringkasan',r:[['Laporan evaluasi Absensi & Target Juragan Bilas'],[MODE==='trial'?'Versi trial':'Aplikasi asli'],['Periode',fdate(v.s)+' - '+fdate(v.e)],[],['Yang perlu diperhatikan'],...v.cat.map(c=>[c])]},
    {n:'Karyawan',r:[['Nama','Hari aktif','Terakhir membuka','Input ditolak','Hari masuk','Kali terlambat','Menit terlambat','Tanpa keterangan (hari)','Izin (hari)','Lupa absen pulang','Target diisi (hari)','Capai target (hari)','Cucian (pcs)','Express (pcs)','Lembur (menit)','Level','Golongan','Ceklis lulus','SP'],...v.emp.map(q=>[q.n,q.hari,evJam(q.akhir),q.gagal,q.masuk,q.telat,q.mnt,q.alpa,q.izin,q.pulang,q.isi,q.capai,q.pcs,q.exp,q.lembur,q.lv,q.gol,q.lulus,q.sp])]},
    {n:'Manajer',r:[['Tugas Manajer','Hasil'],...v.mgr,[],['Menunggu Manajer saat ini','Jumlah'],...v.wait,[],['Akun','Hari membuka','Terakhir membuka'],...v.boss.map(q=>[q.n,q.hari.length,evJam(q.akhir)])]},
    {n:'Aplikasi',r:[['Fitur','Jumlah data','Karyawan yang memakai'],...v.fit.map(q=>[q[0],q[1],q[2]===null?'':q[2]]),[],['Kelancaran','Nilai'],...v.app,[],['Pesan yang muncul ke pengguna','Jenis','Berapa kali','Orang'],...v.err.map(q=>[q[1],q[0],q[2],q[3]])]}];
  const a=document.createElement('a');a.href=URL.createObjectURL(xlsx(s));a.download=`Laporan evaluasi ${MODE==='trial'?'trial ':''}${v.s} sampai ${v.e}.xlsx`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);
}
$('#dlg').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b||!V)return;const a=b.dataset.v;if(a==='close'){V=null;closeG()}if(a==='print')window.print();if(a==='xlsx')try{evUnduh();toast('Laporan Excel diunduh.')}catch(x){toast('File tidak bisa dibuat. Pakai Cetak atau simpan PDF.')}});
$('#dlg').addEventListener('change',e=>{if(e.target.id==='evP')openEval(e.target.value)});
// Gangguan halaman dicatat untuk laporan evaluasi, paling banyak 5 per sekali buka
const galat=new Set();
function lapor(m){m=String(m||'').slice(0,180);if(!m||!S.auth||galat.has(m)||galat.size>=5)return;galat.add(m);call('api_galat',S.auth,{m}).catch(()=>{})}
window.addEventListener('error',e=>{if(e.message&&e.message!=='Script error.'&&!/ResizeObserver/.test(e.message))lapor(e.message+(e.lineno?' (baris '+e.lineno+')':''))});
window.addEventListener('unhandledrejection',e=>lapor((e.reason&&e.reason.message)||e.reason));

// ---- data ----
const KEY='jb_level_auth'+(MODE==='trial'?'_trial':'');
async function call(fn,...args){
  let r,d;
  // text/plain supaya browser tidak mengirim permintaan awal (preflight) yang tidak didukung Apps Script
  try{r=await fetch(API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn,args,mode:MODE}),credentials:'omit',redirect:'follow'})}catch(e){throw new Error('Tidak tersambung ke server. Cek internet lalu coba lagi.')}
  try{d=await r.json()}catch(e){throw new Error('Server sedang sibuk. Coba lagi sebentar.')}
  if(!d.ok)throw new Error(d.e);
  return d.v;
}
function msg(e){const m=String((e&&e.message)||e||'');if(/^AUTH:/.test(m)||m.includes('AUTH:')){setTimeout(logout,1500);return 'Sesi berakhir. Silakan masuk lagi.'}return m.replace(/^Error:\s+/,'')||'Gagal. Coba lagi.'}
function vLogin(){
  const opts=S.names_.map(n=>`<option value="${esc(n.id)}">${esc(n.name)}${n.role!=='Karyawan'?' ('+esc(n.role)+')':''}</option>`).join('');
  return `<section class="hero" id="login"><div class="lvcard"><div class="lvbig" style="font-size:clamp(40px,9vw,64px)">Masuk<small>Pilih namamu lalu ketik PIN. Belum punya PIN? Minta ke Manajer.</small></div></div><div class="panel"><label class="f" for="lName">Nama</label><select id="lName"><option value="">${S.names_.length?'Pilih nama':'Memuat daftar nama…'}</option>${opts}</select><label class="f" for="lPin" style="margin-top:14px">PIN</label><input id="lPin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="current-password"><div style="margin-top:16px"><button class="acc" id="loginBtn" style="width:100%">Masuk</button></div></div></section>`;
}
async function doLogin(b){
  const id=$('#lName').value,pin=$('#lPin').value.trim();if(!id||!pin){toast('Pilih nama dan isi PIN.');return}
  b.disabled=true;b.textContent='Memeriksa…';
  try{const me=await call('api_login',{id,pin});S.auth={id,pin};try{localStorage.setItem(KEY,JSON.stringify(S.auth))}catch(e){}apply({me});S.loaded={req:false,res:false,staff:false};render();await load()}
  catch(e){toast(String((e&&e.message)||'').includes('AUTH:')?'Nama atau PIN salah.':msg(e));b.disabled=false;b.textContent='Masuk'}
}
function logout(){S.auth=null;S.perf={...S.perf,lv:{},tasks:[],reps:[],reviews:[],reports:[]};S.pay={lock:false,rates:[],slips:[]};S.daily=[];S.jd=JD0;S.iz=IZ0;S.dj=null;S.hp=null;S.kerja={list:[],pend:[]};S.izt='d';S.jw='';S.jf=null;S.lb={cfg:{jam:0,makan:0,lebih:3},rows:[]};S.exp={cfg:[],rows:[],ords:[],now:''};S.abs={cfg:{outlet:[],titik:{},radius:10,tol:5,shift:{}},rows:[]};S.absDay='';S.req=[];S.res=[];S.staff=[];S.detail=null;S.tab='req';try{localStorage.removeItem(KEY)}catch(e){}loadNames_();render()}
async function loadNames_(){try{S.names_=await call('api_names');if(!S.auth){const app=$('#app');const v=$('#lName')?.value,pin=$('#lPin')?.value;app.innerHTML=vLogin();if(v)$('#lName').value=v;if(pin)$('#lPin').value=pin}}catch(e){toast(msg(e))}}
function apply(d){
  if(d.me){S.me=d.me.id;S.mgr=d.me.role==='Manajer';S.own=d.me.role==='Owner';S.view=(S.mgr||S.own)?'mgr':'emp';if(S.own&&S.tab==='req')S.tab='dash';if(S.view==='emp'&&!['home','tes','target','pay','info','video','express','absen','lembur','jadwal','izin','kasbon'].includes(S.tab))S.tab='home';S.names[d.me.id]=d.me.name}
  if(d.staff){S.staff=d.staff;for(const x of d.staff)S.names[x.id]=x.name}
  if(d.req)S.req=d.req;if(d.res)S.res=d.res;if(d.daily)S.daily=d.daily;if(d.pay)S.pay=d.pay;if(d.perf)S.perf=d.perf;if(d.exp){S.exp=d.exp;S.expAt=Date.now()}if(d.abs)S.abs=d.abs;if(d.lb)S.lb=d.lb;if(d.jd)S.jd=d.jd;if(d.iz)S.iz=d.iz;if(d.kerja)S.kerja=d.kerja;if(d.today)S.srvToday=d.today;
}
async function load(){
  if(!S.auth||S.busy)return;S.busy=true;
  try{const d=await call('api_data',S.auth);apply(d);S.loaded={req:true,res:true,staff:true};S.stale=false}
  catch(e){const m=msg(e);if(!S.auth){S.busy=false;return}S.stale=true;S.loaded={req:true,res:true,staff:true};toast(m)}
  S.busy=false;if($('#ov').hidden)render();
}
setInterval(()=>{if(document.visibilityState==='visible'&&S.auth&&$('#ov').hidden&&!document.activeElement?.matches('input,textarea,select'))load()},30000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.auth)load()});
$('#app').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='lPin')$('#loginBtn')?.click()});
// Pita penanda versi trial, atau pemberitahuan sebelum aplikasi asli mulai dipakai
function pita(){
  const el=$('#pita'),t=MODE==='trial',ok=today()>=MULAI;
  document.body.classList.toggle('trial',t);
  el.innerHTML=t?(ok?'<b>Trial sudah selesai.</b> <a href="../">Buka aplikasi asli</a>':'<b>VERSI TRIAL.</b> Data di sini hanya untuk latihan, tidak masuk ke aplikasi asli.'):ok?'':'<b>Mulai dipakai 1 Januari 2027.</b> Sampai 31 Desember, absen dan target diisi di <a href="trial/">versi trial</a>.';
  el.hidden=!el.innerHTML;
}
document.addEventListener('visibilitychange',pita);
(()=>{
  S.init=true;pita();
  try{const a=JSON.parse(localStorage.getItem(KEY)||'null');if(a&&a.id&&a.pin)S.auth=a}catch(e){}
  if(S.auth){render();load()}else{render();loadNames_()}
})();
render();
}
