/* ===== Shehzad Auto — Admin Panel (full store control) ===== */
var SA_ADMIN_USER = null;
function who(){ return SA_ADMIN_USER ? (SA_ADMIN_USER.email || 'Admin') : ''; }
function saveArr(key){ if (saveContent({ [key]: C[key] })) toast('Saved'); }

/* ---------- SECURE SUPABASE AUTH ---------- */
function showLogin(message){
  document.getElementById('app-view').style.display = 'none';
  document.getElementById('login-view').style.display = 'grid';
  if (message) { var e=document.getElementById('lg-err'); e.textContent=message; e.style.display='block'; }
  var pass=document.getElementById('lg-pass');
  if (pass) pass.onkeydown=function(e){ if(e.key==='Enter') tryLogin(); };
  var go=document.getElementById('lg-go'); if(go) go.onclick=tryLogin;
}
async function verifyAdmin(user){
  var db=initSupabaseClient(); if(!db||!user) return false;
  var r=await db.from('site_admin_roles').select('role').eq('user_id',user.id).maybeSingle();
  if(r.error||!r.data||['admin','editor'].indexOf(r.data.role)<0) return false;
  SA_ADMIN_USER=user; return true;
}
async function tryLogin(){
  var db=initSupabaseClient();
  if(!db){ showLogin('Secure sign-in could not load. Check your connection and retry.'); return; }
  var email=document.getElementById('lg-user').value.trim();
  var password=document.getElementById('lg-pass').value;
  var err=document.getElementById('lg-err'); err.style.display='none';
  var res=await db.auth.signInWithPassword({email:email,password:password});
  if(res.error){ err.textContent='Sign-in failed. Check your email and password.'; err.style.display='block'; return; }
  if(!await verifyAdmin(res.data.user)){
    await db.auth.signOut(); err.textContent='This account has not been granted admin access.'; err.style.display='block'; return;
  }
  location.reload();
}
async function logout(){ var db=initSupabaseClient(); if(db) await db.auth.signOut(); location.reload(); }

/* ---------- APP ---------- */
function renderApp(){
  document.getElementById('login-view').style.display = 'none';
  document.getElementById('app-view').style.display = 'flex';
  document.getElementById('a-who').textContent = who();
  document.querySelectorAll('.a-tab').forEach(function(t){ t.addEventListener('click', function(){ setTab(t.getAttribute('data-tab')); }); });
  renderSvcMgr(); renderStepMgr(); renderGalMgr();
  setTab('dash');
}
function setTab(name){
  document.querySelectorAll('.a-tab').forEach(function(t){ t.classList.toggle('on', t.getAttribute('data-tab') === name); });
  document.querySelectorAll('.a-pane').forEach(function(p){ p.style.display = (p.id === 'pane-' + name) ? 'block' : 'none'; });
  if (name === 'dash') renderDash();
  if (name === 'book') renderBookings();
  if (name === 'msg') renderMessages();
  if (name === 'users') renderUsers();
}

/* dashboard */
async function renderDash(){
  var db=initSupabaseClient();
  var b=[],m=[];
  if(db){
    var results=await Promise.all([db.from('site_bookings').select('*').order('created_at',{ascending:false}),db.from('site_messages').select('id').order('created_at',{ascending:false})]);
    if(!results[0].error) b=results[0].data||[];
    if(!results[1].error) m=results[1].data||[];
  }
  var week=b.filter(function(x){return Date.now()-new Date(x.created_at).getTime()<7*864e5;}).length;
  document.getElementById('kpi-book').textContent=b.length;
  document.getElementById('kpi-msg').textContent=m.length;
  document.getElementById('kpi-week').textContent=week;
  document.getElementById('kpi-users').textContent='Secure';
  var t=document.getElementById('recent-table');
  if(!b.length){t.innerHTML='<tr><td class="empty">No bookings yet — new requests will appear here.</td></tr>';return;}
  t.innerHTML=b.slice(0,6).map(function(x){return '<tr><td><b>'+esc(x.customer_name)+'</b></td><td>'+esc(x.phone)+'</td><td>'+esc(x.package_name||'—')+'</td><td>'+(x.preferred_date?esc(x.preferred_date):'—')+'</td><td style="color:var(--faint)">'+new Date(x.created_at).toLocaleDateString()+'</td></tr>';}).join('');
}

/* static content editor */
function buildContentEditor(){
  var host = document.getElementById('content-editor');
  var html = '';
  FIELD_GROUPS.forEach(function(g){
    html += '<div class="a-card"><h3>'+esc(g.name)+'</h3><div class="cd">Save happens automatically when you change a field.</div><div class="form-grid">';
    g.fields.forEach(function(f){
      var k = f[0], lab = f[1], type = f[2];
      html += '<div class="field '+(type==='ta'?'full':'')+'"><label>'+lab+'</label>';
      if (type === 'ta') html += '<textarea data-key="'+k+'" rows="3">'+esc(val(k))+'</textarea>';
      else html += '<input data-key="'+k+'" value="'+esc(val(k))+'">';
      html += '</div>';
    });
    html += '</div></div>';
  });
  host.innerHTML = html;
  host.querySelectorAll('[data-key]').forEach(function(el){
    el.addEventListener('change', function(){
      saveContent({ [el.getAttribute('data-key')]: el.value });
      toast('Saved: ' + el.getAttribute('data-key'));
    });
  });
}

/* SERVICES — add / edit / remove */
function iconOptions(sel){
  var o = '';
  for (var k in SVC_ICONS) o += '<option value="'+k+'"'+(k===sel?' selected':'')+'>'+SVC_ICONS[k]+'</option>';
  return o;
}
function renderSvcMgr(){
  var host = document.getElementById('svc-mgr'); if (!host) return;
  var arr = C.services || [];
  var html = '<div class="a-card"><h3>Core Services — Add / Edit / Remove</h3><div class="cd">These cards appear on the Home page and Machinery page. Changes apply instantly.</div>';
  arr.forEach(function(it, i){
    html += '<div class="m-item">'
      + '<div class="form-grid"><div class="field"><label>Service '+(i+1)+' — Title</label><input data-svct="'+i+'" value="'+esc(it.t)+'"></div>'
      + '<div class="field"><label>Icon</label><select data-svci="'+i+'">'+iconOptions(it.ic||'cpu')+'</select></div></div>'
      + '<div class="field" style="margin-top:10px"><label>Service '+(i+1)+' — Points (one per line, max 3)</label><textarea data-svcp="'+i+'" rows="3">'+esc(it.p)+'</textarea></div>'
      + '<div class="field" style="margin-top:10px"><label></label><button class="a-del" data-rmsvc="'+i+'">Delete Service '+(i+1)+'</button></div>'
      + '</div>';
  });
  html += '<button class="btn btn-ghost" id="add-svc" style="margin-top:8px">+ Add New Service</button></div>';
  host.innerHTML = html;
  host.querySelectorAll('[data-svct]').forEach(function(inp){
    inp.addEventListener('change', function(){ C.services[+inp.getAttribute('data-svct')].t = inp.value; saveArr('services'); });
  });
  host.querySelectorAll('[data-svcp]').forEach(function(inp){
    inp.addEventListener('change', function(){ C.services[+inp.getAttribute('data-svcp')].p = inp.value; saveArr('services'); });
  });
  host.querySelectorAll('[data-svci]').forEach(function(sel){
    sel.addEventListener('change', function(){ C.services[+sel.getAttribute('data-svci')].ic = sel.value; saveArr('services'); });
  });
  host.querySelectorAll('[data-rmsvc]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var i = +btn.getAttribute('data-rmsvc');
      if (!confirm('Delete "' + C.services[i].t + '" from the website?')) return;
      C.services.splice(i, 1); saveArr('services'); renderSvcMgr();
    });
  });
  document.getElementById('add-svc').addEventListener('click', function(){
    C.services.push({ t: 'New Service', p: 'Point one\nPoint two\nPoint three', ic: 'cpu' });
    saveArr('services'); renderSvcMgr();
  });
}

/* PROCESS STEPS — add / edit / remove */
function renderStepMgr(){
  var host = document.getElementById('step-mgr'); if (!host) return;
  var arr = C.steps || [];
  var html = '<div class="a-card"><h3>Protocol Steps — Add / Edit / Remove</h3><div class="cd">The process cards shown on the Machinery page.</div>';
  arr.forEach(function(it, i){
    html += '<div class="m-item">'
      + '<div class="form-grid"><div class="field"><label>Step '+(i+1)+' — Title</label><input data-stpt="'+i+'" value="'+esc(it.t)+'"></div>'
      + '<div class="field"><label>Bottom Note</label><input data-stpn="'+i+'" value="'+esc(it.n)+'"></div></div>'
      + '<div class="field" style="margin-top:10px"><label>Step '+(i+1)+' — Description</label><textarea data-stpd="'+i+'" rows="2">'+esc(it.d)+'</textarea></div>'
      + '<div class="field" style="margin-top:10px"><label></label><button class="a-del" data-rmstep="'+i+'">Delete Step '+(i+1)+'</button></div>'
      + '</div>';
  });
  html += '<button class="btn btn-ghost" id="add-step" style="margin-top:8px">+ Add New Step</button></div>';
  host.innerHTML = html;
  var bind = function(attr, f){
    host.querySelectorAll('[' + attr + ']').forEach(function(inp){
      inp.addEventListener('change', function(){ C.steps[+inp.getAttribute(attr)][f] = inp.value; saveArr('steps'); });
    });
  };
  bind('data-stpt','t'); bind('data-stpd','d'); bind('data-stpn','n');
  host.querySelectorAll('[data-rmstep]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var i = +btn.getAttribute('data-rmstep');
      if (!confirm('Delete step "' + C.steps[i].t + '"?')) return;
      C.steps.splice(i, 1); saveArr('steps'); renderStepMgr();
    });
  });
  document.getElementById('add-step').addEventListener('click', function(){
    C.steps.push({ t: 'New Step', d: 'Describe this step…', n: 'Note' });
    saveArr('steps'); renderStepMgr();
  });
}

async function uploadMedia(file){
  var db=initSupabaseClient();
  if(!db){toast('Image storage is unavailable');return null;}
  var safe=(file.name||'image').replace(/[^a-zA-Z0-9._-]/g,'-');
  var path=Date.now()+'-'+Math.random().toString(36).slice(2,8)+'-'+safe;
  var result=await db.storage.from('workshop-media').upload(path,file,{contentType:file.type||'image/jpeg',upsert:false});
  if(result.error){console.error(result.error);toast('Upload failed — check admin access or use an image URL');return null;}
  return db.storage.from('workshop-media').getPublicUrl(path).data.publicUrl;
}

/* IMAGES */
function buildImages(){
  var host = document.getElementById('image-editor');
  var html = '';
  IMAGE_FIELDS.forEach(function(f){
    html += '<div class="img-row" data-k="'+f[0]+'">'
      + '<img class="thumb" src="'+(val(f[0])||'')+'">'
      + '<div class="meta"><b>'+esc(f[1])+'</b><input placeholder="Paste image link (https://…) or upload below" data-url="'+f[0]+'"></div>'
      + '<label class="up">Upload<input type="file" accept="image/*" data-file="'+f[0]+'" hidden></label>'
      + '</div>';
  });
  host.innerHTML = html;
  host.querySelectorAll('input[data-url]').forEach(function(inp){
    inp.addEventListener('change', function(){
      var k = inp.getAttribute('data-url');
      if (!inp.value.trim()) return;
      if (saveContent({ [k]: inp.value.trim() })) { var row=inp.closest('.img-row'); if(row)row.querySelector('.thumb').src=inp.value.trim(); toast('Image updated'); }
    });
  });
  host.querySelectorAll('input[data-file]').forEach(function(inp){
    inp.addEventListener('change', function(){
      var file = inp.files[0]; if (!file) return;
      uploadMedia(file).then(function(url){
        if (url && saveContent({ [inp.getAttribute('data-file')]: url })) { var row=inp.closest('.img-row'); if(row)row.querySelector('.thumb').src=url; toast('Image uploaded'); }
      });
    });
  });
}

/* GALLERY — add / remove photos */
function renderGalMgr(){
  var host = document.getElementById('gal-mgr'); if (!host) return;
  var arr = C.gallery || [];
  var html = '<div class="a-card"><h3>Gallery Photos — Add / Remove</h3><div class="cd">Photos shown on the Gallery page (and About).</div>'
    + '<div class="gal-grid">';
  arr.forEach(function(src, i){
    html += '<div class="gal-item"><img src="'+src+'"><button class="a-del" data-rmgal="'+i+'">Remove</button></div>';
  });
  html += '</div>'
    + '<div class="form-grid" style="margin-top:18px">'
    + '<div class="field"><label>Add by link</label><input id="gal-url" placeholder="https://…/photo.jpg"></div>'
    + '<div class="field"><label>…or upload a photo</label><label class="up">Choose Photo<input type="file" accept="image/*" id="gal-file" hidden></label></div>'
    + '<div class="full"><button class="btn btn-ghost" id="gal-add">Add Photo by Link</button></div>'
    + '</div></div>';
  host.innerHTML = html;
  host.querySelectorAll('[data-rmgal]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var i = +btn.getAttribute('data-rmgal');
      C.gallery.splice(i, 1); saveArr('gallery'); renderGalMgr();
    });
  });
  document.getElementById('gal-add').addEventListener('click', function(){
    var v = document.getElementById('gal-url').value.trim();
    if (!v) { toast('Paste a photo link first'); return; }
    C.gallery.push(v); saveArr('gallery'); renderGalMgr();
  });
  document.getElementById('gal-file').addEventListener('change', function(){
    var file = this.files[0]; if (!file) return;
    uploadMedia(file).then(function(url){ if(url){ C.gallery.push(url); saveArr('gallery'); renderGalMgr(); } });
  });
}

/* bookings / messages */
async function renderBookings(){
  var db=initSupabaseClient(), t=document.getElementById('book-table');
  t.innerHTML='<tr><td class="empty">Loading bookings…</td></tr>';
  if(!db){t.innerHTML='<tr><td class="empty">Database unavailable.</td></tr>';return;}
  var r=await db.from('site_bookings').select('*').order('created_at',{ascending:false});
  if(r.error){t.innerHTML='<tr><td class="empty">Could not load bookings.</td></tr>';return;}
  var b=r.data||[];
  if(!b.length){t.innerHTML='<tr><td class="empty">No bookings yet.</td></tr>';return;}
  t.innerHTML=b.map(function(x){return '<tr><td><b>'+esc(x.customer_name)+'</b><div style="color:var(--faint);font-size:11px">'+new Date(x.created_at).toLocaleString()+'</div></td><td>'+esc(x.phone)+'</td><td>'+esc(x.package_name||'—')+'</td><td>'+esc(x.preferred_date||'—')+'</td><td>'+esc(x.notes||'')+'</td><td><button class="rm" data-rm-book="'+x.id+'">Delete</button></td></tr>';}).join('');
  t.querySelectorAll('[data-rm-book]').forEach(function(btn){btn.addEventListener('click',async function(){var del=await db.from('site_bookings').delete().eq('id',btn.getAttribute('data-rm-book'));if(del.error){toast('Delete failed');return;}renderBookings();renderDash();toast('Booking deleted');});});
}
async function renderMessages(){
  var db=initSupabaseClient(), t=document.getElementById('msg-table');
  t.innerHTML='<tr><td class="empty">Loading messages…</td></tr>';
  if(!db){t.innerHTML='<tr><td class="empty">Database unavailable.</td></tr>';return;}
  var r=await db.from('site_messages').select('*').order('created_at',{ascending:false});
  if(r.error){t.innerHTML='<tr><td class="empty">Could not load messages.</td></tr>';return;}
  var m=r.data||[];
  if(!m.length){t.innerHTML='<tr><td class="empty">No messages yet.</td></tr>';return;}
  t.innerHTML=m.map(function(x){return '<tr><td><b>'+esc(x.customer_name)+'</b><div style="color:var(--faint);font-size:11px">'+new Date(x.created_at).toLocaleString()+'</div></td><td>'+esc(x.phone||'—')+'</td><td>'+esc(x.email||'—')+'</td><td>'+esc(x.message||'')+'</td><td><button class="rm" data-rm-msg="'+x.id+'">Delete</button></td></tr>';}).join('');
  t.querySelectorAll('[data-rm-msg]').forEach(function(btn){btn.addEventListener('click',async function(){var del=await db.from('site_messages').delete().eq('id',btn.getAttribute('data-rm-msg'));if(del.error){toast('Delete failed');return;}renderMessages();renderDash();toast('Message deleted');});});
}

/* access & settings — identity/passwords are managed by Supabase Auth */
function renderUsers(){
  var host=document.getElementById('user-list'); if(!host)return;
  host.innerHTML='<div class="cd">Signed in as <b>'+esc(who())+'</b>. Staff accounts and roles are managed securely in Supabase Authentication and the site_admin_roles table. Passwords are never stored in this website.</div>';
}
async function changeMyPassword(){
  var a=document.getElementById('ch-new').value, b=document.getElementById('ch-confirm').value;
  if(a.length<10){toast('Use a password of at least 10 characters');return;}
  if(a!==b){toast('Passwords do not match');return;}
  var db=initSupabaseClient();
  var r=await db.auth.updateUser({password:a});
  if(r.error){console.error(r.error);toast('Password update failed');return;}
  document.getElementById('ch-new').value='';document.getElementById('ch-confirm').value='';toast('Password updated securely');
}
async function resetSite(){
  if (!confirm('Reset site content and permanently delete all bookings/messages? This cannot be undone.')) return;
  var db=initSupabaseClient();
  if(!db)return;
  var content=await db.from('site_content').update({content:{},updated_by:SA_ADMIN_USER.id,updated_at:new Date().toISOString()}).eq('id',1);
  var books=await db.from('site_bookings').delete().gte('created_at','1970-01-01T00:00:00Z');
  var msgs=await db.from('site_messages').delete().gte('created_at','1970-01-01T00:00:00Z');
  if(content.error||books.error||msgs.error){toast('Reset did not complete — check permissions');return;}
  localStorage.removeItem('sa_content'); loadContent(); location.reload();
}

document.addEventListener('DOMContentLoaded', function(){
  Promise.resolve(window.SA_READY).then(async function(){
    var db=initSupabaseClient();
    if(!db){showLogin('Secure sign-in service is unavailable.');return;}
    var session=await db.auth.getSession();
    var user=session.data&&session.data.session&&session.data.session.user;
    if(user&&await verifyAdmin(user)){
      renderApp(); buildContentEditor(); buildImages();
    }else{
      if(user)await db.auth.signOut();
      showLogin();
    }
    var b3=document.getElementById('reset-btn'); if(b3)b3.addEventListener('click',resetSite);
    var b6=document.getElementById('ch-pass-btn'); if(b6)b6.addEventListener('click',changeMyPassword);
    var b4=document.getElementById('logout-btn'); if(b4)b4.addEventListener('click',logout);
    var b5=document.getElementById('open-site'); if(b5)b5.addEventListener('click',function(){window.open('index.html','_blank');});
  }).catch(function(e){console.error(e);showLogin('Could not initialize secure admin.');});
});
