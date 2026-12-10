const LV=["Pengenalan Komputer","Mengetik dan Office","Internet dan Keamanan Digital","Desain Grafis","Coding Dasar","Web Development","Proyek Karya Digital"];
PAGES.Materi=["",async()=>{const l=await q(db.from("lessons").select("*").order("level")),d=(await all("lesson_done")).map(x=>x.lesson_id);
return(staff()?card("Tambah materi",`<select id="l">${LV.map((n,i)=>`<option value="${i+1}">Level ${i+1}: ${n}</option>`).join("")}</select>`+inp("t","Judul")+area("x","Isi materi")+isianBerkas()+btn("Terbitkan","tambahBerkas('lessons',{level:v('l'),title:v('t'),content:v('x')})")):"")
+l.map(m=>card(`Level ${m.level}: ${m.title}`,`<p>${esc(m.content)}</p>`+lampiran(m)+(staff()?"":d.includes(m.id)?"✅ Selesai":btn("Tandai selesai",`run(db.from('lesson_done').insert({lesson_id:'${m.id}'}))`)))).join("")}];
async function tambahBerkas(t,o){if(!o.title)return alert("Isi judul");run(db.from(t).insert({...o,...await ambilBerkas()}))}
