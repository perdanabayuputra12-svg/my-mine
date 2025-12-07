// Script: falling hearts, local storage messages, play button
(function(){
  // Falling hearts (Romantic Smooth)
  const hearts = document.getElementById('hearts');
  function createHeart(){
    const h = document.createElement('div');
    h.className = 'heart';
    h.style.left = (Math.random()*100)+'%';
    h.style.fontSize = (14 + Math.random()*24) + 'px';
    h.style.animationDuration = (6 + Math.random()*6) + 's';
    h.style.color = ['#ff9cc9','#ff5c8a','#ffd4e6'][Math.floor(Math.random()*3)];
    h.innerText = '❤';
    hearts.appendChild(h);
    setTimeout(()=> h.remove(), 14000);
  }
  setInterval(createHeart, 700);
  for(let i=0;i<6;i++) createHeart();

  // Play button opens YouTube search for "Kasih Putih"
  document.getElementById('playBtn').addEventListener('click', function(){
    window.open('https://www.youtube.com/results?search_query=Kasih+Putih', '_blank');
  });

  // Local-storage based message saving (user requested messages stored in site)
  const form = document.getElementById('loveForm');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const msg = document.getElementById('msg').value.trim();
    if(!name || !msg) return alert('Isi nama dan pesan ya 😄');
    const entry = {name, msg, date: new Date().toISOString()};
    const existing = JSON.parse(localStorage.getItem('love_messages_v1') || '[]');
    existing.push(entry);
    localStorage.setItem('love_messages_v1', JSON.stringify(existing));
    alert('Pesan terkirim! Terima kasih ❤️');
    form.reset();
  });

  // View messages (admin) - shows messages stored in this browser only
  document.getElementById('viewBtn').addEventListener('click', function(){
    // simple admin passphrase prompt
    const pass = prompt('Masukkan kata kunci admin untuk melihat pesan:');
    if(pass !== 'bayu-admin-2025'){ alert('Kata kunci salah.'); return; }
    const msgs = JSON.parse(localStorage.getItem('love_messages_v1') || '[]');
    if(msgs.length === 0){ alert('Belum ada pesan.'); return; }
    let out = 'Pesan yang tersimpan (di browser ini):\n\n';
    msgs.forEach((m,i)=> out += (i+1)+'. '+m.name+' — '+new Date(m.date).toLocaleString()+'\n'+m.msg+'\n\n');
    // show in new window
    const w = window.open('', '_blank', 'width=600,height=600');
    w.document.write('<pre style="white-space:pre-wrap;font-family:system-ui;">'+out+'</pre>');
  });

})();
