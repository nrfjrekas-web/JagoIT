PAGES.Profil=["",async()=>{
let h=`<div class="top"><div class="ava">${esc(me.full_name[0]?.toUpperCase())}</div><h3>${esc(me.full_name)}</h3>${{student:"Siswa",teacher:"Pembina",super_admin:"Admin"}[me.role]}</div>`;
if(!staff()){const[l,d,s,k,a]=await Promise.all(["lessons","lesson_done","submissions","quiz_attempts","attendance"].map(all));
const rata=r=>{const n=r.filter(x=>x.score!=null);return n.length?Math.round(n.reduce((t,x)=>t+ +x.score,0)/n.length):0},p=l.length?Math.round(d.length/l.length*100):0;
const bar=(n,x)=>`<div>${n}: ${x}%<progress max="100" value="${x}"></progress></div>`;
h+=card("Progres materi",`<div class="donut" style="--p:${p}"><span>${p}%</span></div>`)+card("Performa",bar("Nilai tugas",rata(s))+bar("Nilai kuis",rata(k))+bar("Kehadiran",a.length?Math.round(a.filter(x=>x.status=="Hadir"||x.status=="Terlambat").length/a.length*100):0))}
return h+card("Ganti kata sandi",`<input id="np" type="password" placeholder="Kata sandi baru (min. 8 karakter)" aria-label="Kata sandi baru">`+btn("Ganti","gantiSandi()"))}];
const gantiSandi=()=>$("np").value.length<8?alert("Minimal 8 karakter"):run(db.auth.updateUser({password:$("np").value}));
