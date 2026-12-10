let cari="";
const menuOpen=o=>app.classList.toggle("open",o);
const buka=(t,c="")=>{tab=t;cari=c;show()};
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const bawah={Beranda:"M3 11l9-8 9 8v10h-6v-6H9v6H3z",Materi:"M4 5l8 2 8-2v14l-8 2-8-2zM12 7v14",Tugas:"M6 3h12v18H6zM9 8h6M9 12h6M9 16h4",Profil:"M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-8 15-8 16 0z"};
async function show(){
const names=["Beranda","Jadwal","Materi","Tugas","Kuis","Absensi",...(staff()?["Laporan"]:[]),...(me.role=="super_admin"?["Pengguna"]:[]),"Profil"];
menuOpen(false);
app.innerHTML=`<header><button class="grid" aria-label="Buka menu" onclick="menuOpen(true)"><i></i><i></i><i></i><i></i></button><b><em>Hai,</em> ${esc(me.full_name.split(" ")[0])}</b><button class="ava" aria-label="Profil" onclick="buka('Profil')">${esc(me.full_name[0]?.toUpperCase())}</button></header><div class="shade" onclick="menuOpen(false)"></div><nav>${names.map(n=>`<button class="${n==tab?"on":""}" onclick="buka('${n}')">${n}</button>`).join("")}<button class="out" onclick="keluar()">Keluar</button></nav><main id="m">Memuat…</main><footer>${Object.keys(bawah).map(n=>`<button class="${n==tab?"on":""}" onclick="buka('${n}')">${svg(bawah[n])}${n}</button>`).join("")}</footer>`;
const t=tab,h=await PAGES[t][1]();if(t!=tab)return;$("m").innerHTML=h;
if(t=="Materi"&&cari)document.querySelectorAll("#m .c h3").forEach(x=>{const c=x.parentElement;if(!c.querySelector("#t")&&!c.textContent.toLowerCase().includes(cari.toLowerCase()))c.hidden=true})}
start();
