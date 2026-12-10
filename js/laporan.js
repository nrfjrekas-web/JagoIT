PAGES.Laporan=["",async()=>card("Unduh laporan (bisa dibuka di Excel)",btn("Rekap absensi","unduh('attendance')")+btn("Nilai tugas","unduh('submissions')")+btn("Nilai kuis","unduh('quiz_attempts')"))];
async function unduh(t){const p=await all("profiles"),ref={attendance:["sessions","session_id"],submissions:["assignments","assignment_id"],quiz_attempts:["quizzes","quiz_id"]}[t],r=await all(ref[0]);
const rows=(await all(t)).map(x=>[p.find(y=>y.id==x.student_id)?.full_name,r.find(y=>y.id==x[ref[1]])?.title,x.status??x.score??""]);
const cell=c=>`"${String(c??"").replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')}"`;
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+[["Nama","Kegiatan","Hasil"],...rows].map(x=>x.map(cell).join(";")).join("\n")],{type:"text/csv"}));a.download=t+".csv";a.click()}
