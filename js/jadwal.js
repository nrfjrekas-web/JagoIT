PAGES.Jadwal=["",async()=>{const s=await q(db.from("schedules").select("*").order("starts_at"));
return(staff()?card("Tambah jadwal",inp("t","Judul pertemuan")+`<input id="w" type="datetime-local" aria-label="Waktu">`+inp("l","Tempat")+btn("Simpan jadwal","tambahJadwal()")):"")
+(s.map(x=>card(x.title,`${new Date(x.starts_at).toLocaleString("id-ID",{dateStyle:"full",timeStyle:"short"})}<br><small>${esc(x.place)}</small>`+(staff()?btn("Hapus",`hapusJadwal('${x.id}')`):""))).join("")||card("Belum ada jadwal"))}];
const tambahJadwal=()=>v("w")?add("schedules",{title:v("t"),starts_at:new Date(v("w")).toISOString(),place:v("l")}):alert("Isi waktu");
const hapusJadwal=i=>confirm("Hapus jadwal ini?")&&run(db.from("schedules").delete().eq("id",i));
