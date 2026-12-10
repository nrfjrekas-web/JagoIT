PAGES.Beranda=["",async()=>{
const info=await q(db.from("announcements").select("*").order("created_at",{ascending:false}).limit(10));
return `<div class="hero"><h2>Halo, ${esc(me.full_name)}!</h2><p>Belajar IT, Berkarya, Jadi Juara!</p></div><div class="tiles">${["Jadwal","Materi","Tugas","Kuis","Absensi"].map(n=>`<button onclick="tab='${n}';show()">${n}</button>`).join("")}</div>`
+(staff()?card("Buat pengumuman",inp("t","Isi pengumuman")+btn("Terbitkan","add('announcements',{title:v('t')})")):"")
+"<h2>Pengumuman</h2>"+(info.map(a=>card(a.title,`<small>${new Date(a.created_at).toLocaleDateString("id-ID",{dateStyle:"long"})}</small>`)).join("")||card("Belum ada pengumuman"))}];
