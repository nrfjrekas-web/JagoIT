const CDN="https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.15";
let siap,kamera;
const muat=()=>siap??=new Promise((ok,gagal)=>{const s=document.createElement("script");s.src=CDN+"/dist/face-api.js";s.onload=ok;s.onerror=gagal;document.head.append(s)}).then(()=>Promise.all(["tinyFaceDetector","faceLandmark68Net","faceRecognitionNet"].map(n=>faceapi.nets[n].loadFromUri(CDN+"/model")))).catch(e=>{siap=null;alert("Gagal memuat pengenal wajah. Cek internet.");throw e});
const matikan=()=>{kamera?.getTracks().forEach(t=>t.stop());kamera=null};
async function nyalakan(){await muat();matikan();const el=$("vid");try{kamera=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"}})}catch(e){alert("Kamera tidak bisa dibuka. Izinkan akses kamera.");throw e}el.srcObject=kamera;el.hidden=false;await el.play();return el}
const wajah=el=>faceapi.detectAllFaces(el,new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks().withFaceDescriptors();
const status=t=>{const e=$("sw");if(e)e.textContent=t};
async function daftarWajah(){if(!$("izin").checked)return alert("Centang izin orang tua dulu");const id=v("ws"),el=await nyalakan();status("Hadapkan satu wajah ke kamera…");
for(let n=0;n<20&&el.isConnected;n++){const h=await wajah(el);if(h.length==1){await q(db.from("faces").upsert({student_id:id,descriptor:[...h[0].descriptor]}));matikan();el.hidden=true;return status("Wajah terdaftar ✓")}await new Promise(r=>setTimeout(r,500))}matikan();status("Wajah tidak terbaca. Coba lagi di tempat terang.")}
async function hapusWajah(){if(confirm("Hapus data wajah siswa ini?")){await q(db.from("faces").delete().eq("student_id",v("ws")));status("Data wajah dihapus")}}
async function scan(){const sesi=v("wse");if(!sesi)return alert("Buat sesi absensi dulu");const f=await all("faces"),p=await all("profiles");if(!f.length)return alert("Belum ada wajah terdaftar");
const el=await nyalakan(),cocok=new faceapi.FaceMatcher(f.map(x=>new faceapi.LabeledFaceDescriptors(x.student_id,[new Float32Array(x.descriptor)])),0.5),sudah=new Set();status("Memindai…");
while(el.isConnected&&kamera){for(const h of await wajah(el)){const m=cocok.findBestMatch(h.descriptor);if(m.label=="unknown"||sudah.has(m.label))continue;
await q(db.from("attendance").upsert({session_id:sesi,student_id:m.label,status:"Hadir",note:"Scan wajah"},{onConflict:"session_id,student_id",ignoreDuplicates:true}));sudah.add(m.label);status(`✓ ${p.find(x=>x.id==m.label)?.full_name} tercatat (${sudah.size} siswa)`)}await new Promise(r=>setTimeout(r,700))}matikan()}
const absenAsli=PAGES.Absensi[1];
PAGES.Absensi[1]=async()=>{matikan();if(!staff())return absenAsli();
const s=await q(db.from("sessions").select("*").order("created_at",{ascending:false})),p=await q(db.from("profiles").select("*").eq("role","student").eq("is_active",true));
const opsi=(a,k)=>a.map(x=>`<option value="${x.id}">${esc(x[k])}</option>`).join("");
return `<div class="box"><h2>Absen scan wajah</h2><video id="vid" muted playsinline hidden></video><p id="sw" role="status"></p><label>Sesi<select id="wse">${opsi(s,"title")}</select></label>${btn("Mulai scan","scan()")}${btn("Matikan kamera","matikan();$('vid').hidden=true")}<hr><label>Daftarkan wajah siswa<select id="ws">${opsi(p,"full_name")}</select></label><label><input type="checkbox" id="izin" style="width:auto"> Sudah ada izin tertulis orang tua</label>${btn("Daftarkan wajah","daftarWajah()")}${btn("Hapus data wajah","hapusWajah()")}</div>`+await absenAsli()};
