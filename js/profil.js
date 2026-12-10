PAGES.Profil=["",async()=>card(me.full_name,`<small>${esc(me.username)}</small>`)+card("Ganti kata sandi",`<input id="np" type="password" placeholder="Kata sandi baru (min. 8 karakter)" aria-label="Kata sandi baru">`+btn("Ganti","gantiSandi()"))];
const gantiSandi=()=>$("np").value.length<8?alert("Minimal 8 karakter"):run(db.auth.updateUser({password:$("np").value}));
