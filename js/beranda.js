PAGES.Beranda=["🏠",async()=>{
const info=await q(db.from("announcements").select("*").order("created_at",{ascending:false}).limit(10));
const menu=["Materi","Tugas","Absensi"].concat(me.role=="super_admin"?["Pengguna"]:[]);
return `<div class="hero"><h2>Halo, ${esc(me.full_name)}!</h2><p>Belajar IT, Berkarya, Jadi Juara!</p><b>🚀</b></div>
<div class="tiles">${menu.map(n=>`<button onclick="tab='${n}';show()"><span>${PAGES[n][0]}</span>${n}</button>`).join("")}</div>`
+(staff()?card("Buat pengumuman",inp("t","Isi pengumuman")+btn("Terbitkan","add('announcements',{title:v('t')})")):"")
+"<h2>📢 Pengumuman</h2>"+(info.map(a=>card(a.title,`<small>${new Date(a.created_at).toLocaleDateString("id-ID",{dateStyle:"long"})}</small>`)).join("")||card("Belum ada pengumuman"))}];
