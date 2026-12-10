const lampiran=x=>(x.lampiran?btn("Buka file",`bukaFile('${esc(x.lampiran)}')`):"")+(/^https?:\/\//i.test(x.link||"")?`<p><a href="${esc(x.link)}" target="_blank" rel="noopener">Buka link</a></p>`:"");
const isianBerkas=(p="")=>`<label>File: gambar, video, PDF, Word, PPT (maks 50 MB)<input type="file" id="bf${p}" accept="image/*,video/*,.pdf,.doc,.docx,.ppt,.pptx"></label><input id="bl${p}" type="url" placeholder="Atau tempel link https://…" aria-label="Link">`;
async function ambilBerkas(p=""){const o={},f=$("bf"+p)?.files[0],l=$("bl"+p)?.value.trim();
if(l){if(!/^https?:\/\//i.test(l)){alert("Link harus diawali https://");throw 0}o.link=l}
if(f){if(f.size>52428800){alert("File lebih dari 50 MB. Unggah ke YouTube/Drive lalu tempel linknya.");throw 0}
const path=`${me.id}/${Date.now()}-${f.name.replace(/[^A-Za-z0-9._-]/g,"_")}`;await q(db.storage.from("berkas").upload(path,f));o.lampiran=path}return o}
async function bukaFile(p){const w=window.open("","_blank");const d=await q(db.storage.from("berkas").createSignedUrl(p,3600));w?w.location=d.signedUrl:location.href=d.signedUrl}
