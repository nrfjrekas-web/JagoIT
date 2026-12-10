const menuOpen=o=>app.classList.toggle("open",o);
document.addEventListener("keydown",e=>{if(e.key=="Escape")menuOpen(false)});
async function show(){
const names=["Beranda","Jadwal","Materi","Tugas","Kuis","Absensi",...(staff()?["Laporan"]:[]),...(me.role=="super_admin"?["Pengguna"]:[]),"Profil"];
menuOpen(false);
app.innerHTML=`<header><button class="burger" aria-label="Buka menu" onclick="menuOpen(true)"><i></i><i></i><i></i></button><img src="assets/wordmark.webp" alt="JagoIT"></header><div class="shade" onclick="menuOpen(false)"></div><nav>${names.map(n=>`<button class="${n==tab?"on":""}" onclick="tab='${n}';show()">${n}</button>`).join("")}<button class="out" onclick="keluar()">Keluar</button></nav><main id="m">Memuat…</main>`;
const t=tab,h=await PAGES[t][1]();if(t==tab)$("m").innerHTML=h}
start();
