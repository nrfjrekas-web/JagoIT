// Tampilan tabel + CRUD khusus admin
const nama=["full_name","title"];
const R=(k,l,tabel)=>[k,l,"ref",tabel];
const S=(k,l,o)=>[k,l,"select",o];
const YA=[["true","Ya"],["false","Tidak"]];
const T={
announcements:{j:"Pengumuman",f:[["title","Isi"]]},
schedules:{j:"Jadwal",f:[["title","Judul"],["starts_at","Waktu","datetime"],["place","Tempat"]]},
lessons:{j:"Materi",f:[S("level","Level",[1,2,3,4,5,6,7].map(n=>[n,"Level "+n])),["title","Judul"],["content","Isi","area"]]},
assignments:{j:"Tugas",f:[["title","Judul"],["content","Instruksi","area"]]},
submissions:{j:"Pengumpulan tugas",baru:false,f:[R("student_id","Siswa","profiles"),R("assignment_id","Tugas","assignments"),["answer","Jawaban","ro"],["score","Nilai","number"],["feedback","Komentar"]]},
quizzes:{j:"Kuis",f:[["title","Judul"],S("is_published","Terbit",YA)]},
questions:{j:"Soal kuis",f:[R("quiz_id","Kuis","quizzes"),["question","Pertanyaan","area"],["options","Pilihan (satu per baris)","lines"],S("answer","Jawaban benar",[0,1,2,3].map(n=>[n,"Pilihan ke-"+(n+1)]))]},
quiz_attempts:{j:"Hasil kuis",baru:false,ubah:false,f:[R("student_id","Siswa","profiles"),R("quiz_id","Kuis","quizzes"),["score","Nilai"]]},
sessions:{j:"Sesi absensi",f:[["title","Pertemuan"],["code","Kode","ro"],["expires_at","Berlaku sampai","datetime"]]},
attendance:{j:"Kehadiran",f:[R("session_id","Pertemuan","sessions"),R("student_id","Siswa","profiles"),S("status","Status",["Hadir","Terlambat","Izin","Sakit","Alpa"].map(x=>[x,x])),["note","Alasan"]]},
profiles:{j:"Pengguna",f:[["full_name","Nama"],["username","Username","ro"],S("role","Peran",[["student","Siswa"],["teacher","Pembina"],["super_admin","Admin"]]),S("is_active","Aktif",YA)]}};
let D={},REF={};
const teks=(f,x)=>{const[k,,tp,o]=f,val=x[k];if(val==null)return"";if(tp=="ref"){const r=REF[o].find(y=>y.id==val);return r?r.full_name??r.title:""}if(tp=="select")return o.find(p=>String(p[0])==String(val))?.[1]??val;if(tp=="datetime")return new Date(val).toLocaleString("id-ID");if(tp=="lines")return val.join("\n");return val};
async function tabel(t){const c=T[t];D[t]=await all(t);for(const f of c.f)if(f[2]=="ref")REF[f[3]]=await all(f[3]);
return `<div class="box"><div class="bar"><h2>${c.j} (${D[t].length})</h2>${c.baru===false?"":btn("+ Tambah",`isi('${t}')`)}</div><input type="search" placeholder="Cari…" aria-label="Cari ${c.j}" oninput="saring(this)"><div class="scroll"><table><tr>${c.f.map(f=>`<th>${f[1]}</th>`).join("")}<th>Aksi</th></tr>${D[t].map((x,i)=>`<tr>${c.f.map(f=>`<td>${esc(teks(f,x))}</td>`).join("")}<td class="aksi"><button onclick="lihat('${t}',${i})">Lihat</button>${c.ubah===false?"":`<button onclick="isi('${t}',${i})">Edit</button>`}<button class="merah" onclick="hapus('${t}',${i})">Hapus</button></td></tr>`).join("")}</table></div></div>`}
const saring=e=>e.parentElement.querySelectorAll("tr+tr").forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(e.value.toLowerCase()));
function jendela(html){const d=document.createElement("dialog");d.innerHTML=html+`<button class="tutup" onclick="this.closest('dialog').close()">Tutup</button>`;d.onclose=()=>d.remove();document.body.append(d);d.showModal()}
const lihat=(t,i)=>jendela(`<h3>${T[t].j}</h3>`+T[t].f.map(f=>`<small>${f[1]}</small><p>${esc(teks(f,D[t][i]))||"-"}</p>`).join("")+lampiran(D[t][i]));
async function isi(t,i){const x=i==null?{}:D[t][i],fs=T[t].f.filter(f=>f[2]!="ro"&&!(t=="profiles"&&i==null&&f[0]=="is_active"));
for(const f of fs)if(f[2]=="ref")REF[f[3]]=await all(f[3]);
const kolom=([k,l,tp,o])=>{const val=x[k]??"",id=`id="x_${k}"`;
if(tp=="select"||tp=="ref"){const p=tp=="ref"?REF[o].map(r=>[r.id,r.full_name??r.title]):o;return `<select ${id}>${p.map(([a,b])=>`<option value="${a}" ${String(a)==String(val)?"selected":""}>${esc(b)}</option>`).join("")}</select>`}
if(tp=="area"||tp=="lines")return `<textarea ${id} rows="4">${esc(tp=="lines"&&val?val.join("\n"):val)}</textarea>`;
const w=tp=="datetime"&&val?new Date(new Date(val)-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,16):val;
return `<input ${id} type="${tp=="datetime"?"datetime-local":tp||"text"}" value="${esc(w)}">`};
const akun=t!="profiles"?"":(i==null?`<label>Username atau email<input id="x_email"></label>`:"")+`<label>${i==null?"Kata sandi":"Kata sandi baru (boleh kosong)"}<input id="x_sandi" type="password"></label>`;
jendela(`<h3>${i==null?"Tambah":"Edit"} ${T[t].j}</h3>${fs.map(f=>`<label>${f[1]}${kolom(f)}</label>`).join("")}${akun}${["lessons","assignments"].includes(t)?isianBerkas():""}${btn("Simpan",`simpan('${t}',${i??null})`)}`)}
const beres=()=>{document.querySelector("dialog")?.close();show()};
async function fungsi(body){const{error}=await db.functions.invoke("tambah-pengguna",{body});if(error){const d=await error.context?.json?.().catch(()=>null);alert(d?.pesan||"Fungsi gagal. Cek Edge Function.");throw error}}
async function simpan(t,i){const o={};for(const[k,l,tp]of T[t].f){const e=$("x_"+k);if(!e||tp=="ro")continue;let val=e.value.trim();
if(!val&&!["feedback","score","note","content"].includes(k))return alert(l+" wajib diisi");
if(tp=="datetime")val=new Date(val).toISOString();if(tp=="lines")val=val.split("\n").map(s=>s.trim()).filter(Boolean);o[k]=val===""?null:val}
if(t=="attendance"&&!o.note)return alert("Alasan wajib diisi");
if(t=="questions"&&(o.options.length<2||+o.answer>=o.options.length))return alert("Minimal 2 pilihan, dan jawaban benar harus salah satunya");
if(t=="profiles"){const sandi=$("x_sandi").value;if((i==null||sandi)&&sandi.length<8)return alert("Kata sandi minimal 8 karakter");
if(i==null){let email=v("x_email").toLowerCase();if(!email)return alert("Username wajib diisi");if(!email.includes("@"))email+="@jagoit.sch.id";await fungsi({nama:o.full_name,peran:o.role,email,sandi});return beres()}
const u=D[t][i];if(u.id==me.id&&(o.role!="super_admin"||o.is_active!="true"))return alert("Tidak bisa menurunkan atau menonaktifkan akun sendiri");
if(sandi)await fungsi({aksi:"sandi",id:u.id,sandi})}
if(["lessons","assignments"].includes(t))Object.assign(o,await ambilBerkas());
await q(i==null?db.from(t).insert(o):db.from(t).update(o).eq("id",D[t][i].id));beres()}
async function hapus(t,i){const x=D[t][i];if(t=="profiles"&&x.id==me.id)return alert("Akun sendiri tidak bisa dihapus");
if(!confirm("Hapus data ini? Data yang terkait ikut terhapus dan tidak bisa dikembalikan."))return;
if(t=="profiles")await fungsi({aksi:"hapus",id:x.id});
else{let p=db.from(t).delete();p=t=="quiz_attempts"?p.eq("quiz_id",x.quiz_id).eq("student_id",x.student_id):p.eq("id",x.id);const r=await q(p.select());if(!r.length)return alert("Tidak terhapus. Jalankan crud.sql dulu.")}
show()}
for(const[hal,daftar]of Object.entries({Beranda:["announcements"],Jadwal:["schedules"],Materi:["lessons"],Tugas:["assignments","submissions"],Kuis:["quizzes","questions","quiz_attempts"],Absensi:["sessions","attendance"],Pengguna:["profiles"]})){
const asli=PAGES[hal][1];PAGES[hal][1]=async()=>{if(me.role!="super_admin")return asli();let h="";for(const t of daftar)h+=await tabel(t);return h}}
