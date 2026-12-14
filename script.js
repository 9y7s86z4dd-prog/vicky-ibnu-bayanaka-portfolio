// Navigation
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));
document.getElementById('year').textContent=new Date().getFullYear();

// Gallery lightbox
const lightbox=document.getElementById('lightbox');
const lightboxImage=lightbox.querySelector('img');
document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>{lightboxImage.src=item.dataset.full;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightboxImage.src='';}
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeLightbox();});

// Complete bilingual content map. English is the source language in index.html.
const idText = {
 '.nav a':['Tentang','Pengalaman','Keahlian','Proyek','Sertifikasi','Kontak'],
 '.hero .eyebrow':['PORTOFOLIO TEKNIK SIPIL'],
 '.hero-lead':['Lulusan Teknik Sipil yang berfokus pada desain bangunan, dukungan proyek konstruksi, observasi lapangan, dan keselamatan kerja.'],
 '.hero-actions .primary':['Jelajahi proyek <span>↗</span>'],
 '.hero-actions .text-link':['Hubungi saya <span>→</span>'],
 '.hero-meta span':['📍 Padang, Sumatera Barat','Terbuka untuk peluang profesional'],
 '.education-card:nth-child(2) small':['Desain Pemodelan & Informasi Bangunan'],
 '.visual-caption span:last-child':['Koordinasi lapangan<br><small>Bangunan & infrastruktur</small>'],
 '.floating-note span:last-child':['Desain · Dukungan Proyek<br>Keselamatan · Pekerjaan Lapangan'],
 '.intro-strip p':['Menggabungkan gambar teknis, dokumentasi proyek, dan pembelajaran lapangan untuk mendukung solusi infrastruktur yang aplikatif.'],
 '.intro-strip span':['01 / PROFIL'],
 '#about .eyebrow':['01 — TENTANG SAYA'],
 '#about h2':['Rekayasa dengan<br><span>perspektif praktis.</span>'],
 '.about-copy .large-copy':['Saya lulusan Teknik Sipil Institut Teknologi PLN dengan pengalaman menggambar AutoCAD untuk infrastruktur jalur kabel bandara, desain renovasi gedung, dokumentasi konstruksi, administrasi proyek, dan observasi lapangan.'],
 '.about-copy p:nth-child(2)':['Pengalaman saya mencakup penyusunan DED dan gambar teknis, visualisasi bangunan, pengukuran lapangan, perhitungan volume pekerjaan, dukungan estimasi biaya dan jadwal, serta pengamatan praktik keselamatan konstruksi. Saya juga memiliki kompetensi keselamatan konstruksi dan minat pada pengembangan infrastruktur serta proyek energi terbarukan.'],
 '.about-tags span':['Desain Bangunan','Administrasi Proyek','Keselamatan Konstruksi','Observasi Lapangan'],
 '#experience .eyebrow':['02 — PENGALAMAN'],
 '#experience h2':['Tempat saya<br><span>belajar melalui praktik.</span>'],
 '#experience .timeline-item:nth-child(1) h3':['PLTS Cilegon — Kunjungan & Observasi Lapangan'],
 '#experience .timeline-item:nth-child(1) .org':['Institut Teknologi PLN · Cilegon, Indonesia'],
 '#experience .timeline-item:nth-child(1) li':['Mengamati praktik keselamatan dan kesehatan kerja (K3) serta struktur pendukung pada instalasi energi terbarukan skala besar.','Mendokumentasikan hasil observasi lapangan dan berpartisipasi dalam koordinasi teknis lokasi.'],
 '#experience .timeline-item:nth-child(2) h3':['Staf Gedung Perkantoran — Magang'],
 '#experience .timeline-item:nth-child(2) li':['Menyusun Detailed Engineering Design (DED) dan gambar kerja teknis menggunakan AutoCAD dan SketchUp untuk proyek renovasi kantor.','Mendukung visualisasi teknis dan perencanaan sirkulasi ruang yang efisien di fasilitas perusahaan.','Berkoordinasi dengan Tim Manajemen Aset terkait pemeliharaan gedung dan pengembangan infrastruktur.'],
 '#experience .timeline-item:nth-child(3) h3':['Magang Umum'],
 '#experience .timeline-item:nth-child(3) .org':['PT PLN (Persero) UP2D Sumatera Barat'],
 '#experience .timeline-item:nth-child(3) li':['Melakukan pengukuran lapangan, perhitungan volume pekerjaan (data pendukung), dan pemantauan renovasi.','Menyusun dan meninjau Rencana Anggaran Biaya (RAB), kurva-S, serta jadwal proyek.','Mendukung penyusunan laporan perubahan kontrak dan laporan berkala.'],
 '#experience .timeline-item:nth-child(4) h3':['Juru Gambar AutoCAD Lepas — Proyek ILS'],
 '#experience .timeline-item:nth-child(4) .org':['Bandara Internasional Soekarno-Hatta'],
 '#experience .timeline-item:nth-child(4) li':['Menyusun gambar AutoCAD untuk jalur kabel dari gardu teknis menuju area landasan pacu.','Mendukung penggambaran teknis tata letak jalur kabel sesuai kebutuhan proyek.'],
 '#experience .timeline-item:nth-child(5) h3':['Wasit & Hakim Tinju — Jakarta Boxing Open (JBO)'],
 '#experience .timeline-item:nth-child(5) li':['Bertugas sebagai wasit dan hakim pada ajang tinju Jakarta Boxing Open 2023.'],
 '#education .eyebrow':['03 — PENDIDIKAN'],
 '#education h2':['Landasan<br><span>akademis.</span>'],
 '#education .education-card:nth-child(1) h3':['Sarjana Teknik Sipil'],
 '#education .education-card:nth-child(1) small':['Sarjana Teknik (S.T.) · Lulus Agustus 2025'],
 '#education .education-card:nth-child(2) h3':['Desain Pemodelan & Informasi Bangunan'],
 '#education .education-card:nth-child(2) small':['Desain Pemodelan & Informasi Bangunan'],
 '#skills .eyebrow':['04 — KEAHLIAN TEKNIS'],
 '#skills h2':['Perangkat untuk<br><span>mewujudkan gagasan.</span>'],
 '.dark-intro':['Perangkat lunak dan bidang teknis yang ditampilkan dalam portofolio ini.'],
 '.skill-group:nth-child(1) h3':['Desain & Pemodelan'],
 '.skill-group:nth-child(2) h3':['Produktivitas & Komunikasi'],
 '.skill-group:nth-child(3) h3':['Fokus Teknis'],
 '.skill-group:nth-child(3) .skill-pills span':['Keselamatan Konstruksi (K3)','DED & Gambar Teknis','RAB & Perhitungan Volume','Penjadwalan Proyek','Observasi Lapangan'],
 '.skill-note':['Tingkat penguasaan perangkat lunak: Menengah hingga Mahir.'],
 '#projects .eyebrow':['05 — PROYEK & PORTOFOLIO'],
 '#projects h2':['Pilihan kegiatan lapangan<br><span>& pengalaman proyek.</span>'],
 '.project-card:nth-child(1) .project-type':['DESAIN BANGUNAN · NOV 2025 — MEI 2026'],
 '.project-card:nth-child(1) h3':['Renovasi Gedung Perkantoran'],
 '.project-card:nth-child(1) .project-info p:not(.project-type)':['Mendukung penyusunan DED, gambar teknis, visualisasi 3D, dan perencanaan tata ruang untuk renovasi fasilitas kantor PLN Icon Plus.'],
 '.project-card:nth-child(2) .project-type':['OBSERVASI LAPANGAN · MAR — MEI 2026'],
 '.project-card:nth-child(2) h3':['Kunjungan Lapangan PLTS Cilegon'],
 '.project-card:nth-child(2) .project-info p:not(.project-type)':['Mengamati struktur pendukung, praktik keselamatan konstruksi, dan koordinasi lapangan di lokasi proyek energi terbarukan.'],
 '.project-card:nth-child(3) .project-type':['DUKUNGAN PROYEK · SEP 2024 — JAN 2025'],
 '.project-card:nth-child(3) h3':['Renovasi Infrastruktur & Administrasi'],
 '.project-card:nth-child(3) .project-info p:not(.project-type)':['Berkontribusi dalam pengukuran lapangan, perhitungan volume, peninjauan RAB, penjadwalan, dan dokumentasi progres kontrak.'],
 '.project-card:nth-child(4) .project-type':['PENGGAMBARAN TEKNIS · OKT 2023'],
 '.project-card:nth-child(4) h3':['Penggambaran Jalur Kabel ILS — Bandara Soekarno-Hatta'],
 '.project-card:nth-child(4) .project-info p:not(.project-type)':['Menyusun gambar AutoCAD untuk jalur kabel dari gardu teknis menuju area landasan pacu dalam penugasan freelance jangka pendek.'],
 '.project-card:nth-child(5) .project-type':['KEWASITAN OLAHRAGA · 11 MAR 2023'],
 '.project-card:nth-child(5) h3':['Wasit & Hakim Tinju — Jakarta Boxing Open (JBO)'],
 '.project-card:nth-child(5) .project-info p:not(.project-type)':['Bertugas sebagai wasit dan hakim pada ajang tinju Jakarta Boxing Open 2023 di Jakarta, Indonesia.'],
 '.project-card:nth-child(5) .project-tags span':['Wasit','Hakim','Kewasitan Acara'],
 '.gallery-heading h3':['Dokumentasi Lapangan'],
 '.gallery-heading p':['Pilihan foto dari kegiatan magang dan observasi lokasi.'],
 '#credentials .eyebrow':['06 — SERTIFIKASI & PENCAPAIAN'],
 '#credentials h2':['Kredensial yang<br><span>mendukung kompetensi.</span>'],
 '.credential-list article:nth-child(1) h3':['Supervisor K3 Konstruksi — Pengawas Keselamatan Konstruksi'],
 '.credential-list article:nth-child(1) p':['BNSP · LSP Katiga Konstruksi Indonesia / LPJK · Jenjang Kompetensi 5 · 2025'],
 '.credential-list article:nth-child(1) .credential-type':['Profesional'],
 '.credential-list article:nth-child(2) h3':['Drafter Arsitektur — Kelas II'],
 '.credential-list article:nth-child(2) p':['Lembaga Pengembangan Jasa Konstruksi (LPJK) · 2021 · Masa berlaku sertifikat berakhir Juni 2024'],
 '.credential-list article:nth-child(2) .credential-type':['Profesional'],
 '.credential-list article:nth-child(3) .credential-type':['Sertifikasi'],
 '.credential-list article:nth-child(3) p':['Microsoft · 26 Juli 2025'],
 '.credential-list article:nth-child(4) p':['Language Development Center, Institut Teknologi PLN · Skor Konversi 560 · CEFR B2 · 19 Desember 2024'],
 '.credential-list article:nth-child(4) .credential-type':['Bahasa'],
 '.credential-list article:nth-child(5) h3':['Wasit dan Hakim Tinju Tingkat Daerah'],
 '.credential-list article:nth-child(5) p':['Pengurus Provinsi PERTINA DKI Jakarta · November 2022 · Lulus'],
 '.credential-list article:nth-child(5) .credential-type':['Kewasitan olahraga'],
 '.credential-list article:nth-child(6) h3':['Dasar Rigging dan Keselamatan Pengangkatan Crane dengan Simulasi AutoCAD dan Inventor'],
 '.credential-list article:nth-child(6) p':['Global Courses · 9–10 November 2024'],
 '.credential-list article:nth-child(6) .credential-type':['Pelatihan teknis'],
 '.credential-list article:nth-child(7) h3':['Essential Skills — Disrupsi & Transformasi Digital'],
 '.credential-list article:nth-child(7) p':['GNIK bekerja sama dengan Kementerian Ketenagakerjaan RI · 9 Februari 2026 · Nilai 100'],
 '.credential-list article:nth-child(7) .credential-type':['Kursus'],
 '.credential-list article:nth-child(8) h3':['Essential Skills — Efikasi Diri'],
 '.credential-list article:nth-child(8) p':['GNIK · 12 Februari 2026 · Nilai 100'],
 '.credential-list article:nth-child(8) .credential-type':['Kursus'],
 '.credential-list article:nth-child(9) h3':['Keterampilan Digital: Pemasaran Digital'],
 '.credential-list article:nth-child(9) p':['Accenture · FutureLearn · 5 November 2024 · Nilai 92%'],
 '.credential-list article:nth-child(9) .credential-type':['Kursus'],
 '.credential-list article:nth-child(10) h3':['Penerima Beasiswa Prestasi PLN — Angkatan 2022'],
 '.credential-list article:nth-child(10) p':['Institut Teknologi PLN / PT PLN (Persero) · Tahun Akademik 2024/2025'],
 '.credential-list article:nth-child(10) .credential-type':['Pencapaian'],
 '.credential-list article:nth-child(11) h3':['Latihan Keterampilan Manajemen Mahasiswa — Pra-Tingkat Dasar (LKMM Pra-TD)'],
 '.credential-list article:nth-child(11) p':['Himpunan Mahasiswa Teknik Sipil, Institut Teknologi PLN · 4–7 Februari 2021 · Lulus'],
 '.credential-list article:nth-child(11) .credential-type':['Pelatihan'],
 '.credential-list article:nth-child(12) h3':['Webinar Series Teknik Sipil Sesi 100 — Konstruksi Baja Ringan PEB Lite'],
 '.credential-list article:nth-child(12) p':['Sipilpedia Academy · 22 November 2024 · 3 jam pembelajaran'],
 '.credential-list article:nth-child(12) .credential-type':['Webinar'],
 '.credential-list article:nth-child(13) h3':['Webinar Series Teknik Sipil Sesi 101 — Implementasi Sistem Pracetak pada Bangunan Gedung'],
 '.credential-list article:nth-child(13) p':['Sipilpedia Academy · 29 November 2024 · 3 jam pembelajaran'],
 '.credential-list article:nth-child(13) .credential-type':['Webinar'],
 '#contact .eyebrow':['07 — KONTAK'],
 '.contact-main h2':['Mari bangun<br><span>sesuatu yang bermakna.</span>'],
 '.contact-main>p:not(.eyebrow)':['Terbuka untuk peluang profesional, kolaborasi, dan diskusi terkait teknik sipil, konstruksi, keselamatan, serta pengembangan infrastruktur.'],
 '.button.light':['Kirim email ↗'],
 '.contact-details a:nth-child(1) span':['TELEPON / WHATSAPP'],
 '.contact-details a:nth-child(2) span':['EMAIL'],
 '.contact-details a:nth-child(3) span':['LINKEDIN'],
 '.contact-details div span':['LOKASI'],
 '.contact-details div':['<span>LOKASI</span>Padang, Sumatera Barat, Indonesia'],
 'footer p':['© '+new Date().getFullYear()+' Vicky Ibnu Bayanaka. Dibangun dengan tujuan.'],
 'footer>a:last-child':['Kembali ke atas ↑']
};


Object.assign(idText,{
 '.timeline-date':['MAR 2026 — MEI 2026','NOV 2025 — MEI 2026','SEP 2024 — JAN 2025','OKT 2023 · 2 MINGGU','11 MAR 2023'],
 '.skill-group:nth-child(1) .skill-pills span':['AutoCAD','SketchUp','SAP2000','Tekla Structures','Enscape'],
 '.skill-group:nth-child(2) .skill-pills span':['Microsoft Excel','Microsoft Word','Microsoft PowerPoint','Canva'],
 '.project-card:nth-child(1) .project-tags span':['AutoCAD','SketchUp','DED'],
 '.project-card:nth-child(2) .project-tags span':['K3','Observasi Lapangan'],
 '.project-card:nth-child(3) .project-tags span':['RAB','Kurva-S','Pelaporan'],
 '.project-card:nth-child(4) .project-tags span':['AutoCAD','Gambar Teknis','Infrastruktur Bandara'],
 '.project-card:nth-child(5) .project-tags span':['Wasit','Hakim','Kewasitan Acara'],
});
// Translate image alt text and accessible labels without replacing image contents.
const idAttributes = {
 '.hero-visual img': {alt:['Ilustrasi inspeksi teknis saat renovasi gedung perkantoran']},
 '.project-card:nth-child(1) img': {alt:['Renovasi gedung perkantoran yang sedang berlangsung']},
 '.project-card:nth-child(2) img': {alt:['Observasi teknis lapangan di area terbuka']},
 '.project-card:nth-child(3) img': {alt:['Rapat koordinasi proyek']},
 '.project-card:nth-child(4) img': {alt:['Penggambaran jalur kabel AutoCAD untuk proyek ILS bandara']},
 '.gallery-item:nth-child(1) img': {alt:['Inspeksi interior gedung']},
 '.gallery-item:nth-child(2) img': {alt:['Kunjungan tim ke PLTGU Cilegon']},
 '.gallery-item:nth-child(3) img': {alt:['Observasi fasilitas industri']},
 '.gallery-item:nth-child(4) img': {alt:['Foto tim magang']},
 '.gallery-item': {'aria-label':['Lihat foto inspeksi gedung','Lihat foto tim PLTS Cilegon','Lihat foto fasilitas industri','Lihat foto tim magang']},
 '.lightbox-close': {'aria-label':['Tutup gambar']},
 '#lightbox img': {alt:['Dokumentasi proyek yang diperbesar']}
};
const originalAttributes = new Map();
Object.entries(idAttributes).forEach(([selector, attributes]) => {
 const nodes=Array.from(document.querySelectorAll(selector));
 originalAttributes.set(selector,nodes.map(node=>Object.fromEntries(Object.keys(attributes).map(attr=>[attr,node.getAttribute(attr)]))));
});
const originalTitle=document.title;
const originalDescription=document.querySelector('meta[name="description"]').content;

// Keep a pristine copy of every English text node so switching works both ways.
const originalContent=new Map();
Object.keys(idText).forEach(selector=>{
 const nodes=Array.from(document.querySelectorAll(selector));
 originalContent.set(selector,nodes.map(node=>node.innerHTML));
});
function setLanguage(language){
 const isId=language==='id';
 Object.entries(idText).forEach(([selector,translated])=>{
  const nodes=document.querySelectorAll(selector);
  nodes.forEach((node,index)=>{
   if(isId){
    const value=translated[Math.min(index,translated.length-1)];
    if(value!==undefined)node.innerHTML=value;
   }else{
    const originals=originalContent.get(selector)||[];
    if(originals[index]!==undefined)node.innerHTML=originals[index];
   }
  });
 });
 Object.entries(idAttributes).forEach(([selector, attributes]) => {
  const nodes=document.querySelectorAll(selector);
  nodes.forEach((node,index) => {
   Object.entries(attributes).forEach(([attribute,values]) => {
    if(isId) {
     const value=values[Math.min(index,values.length-1)];
     if(value!==undefined) node.setAttribute(attribute,value);
    } else {
     const original=originalAttributes.get(selector)?.[index]?.[attribute];
     if(original===null || original===undefined) node.removeAttribute(attribute);
     else node.setAttribute(attribute,original);
    }
   });
  });
 });
 document.documentElement.lang=language;
 document.title=isId?'Vicky Ibnu Bayanaka, S.T. | Teknik Sipil':originalTitle;
 document.querySelector('meta[name="description"]').content=isId?'Portofolio profesional Vicky Ibnu Bayanaka, lulusan Teknik Sipil dengan pengalaman desain bangunan, administrasi proyek, observasi lapangan, dan keselamatan konstruksi.':originalDescription;
 const toggle=document.getElementById('language-toggle');
 toggle.textContent=isId?'ID / EN':'EN / ID';
 toggle.setAttribute('aria-label',isId?'Switch to English':'Ganti ke Bahasa Indonesia');
 try{localStorage.setItem('portfolio-language',language);}catch(error){}
}
const languageToggle=document.getElementById('language-toggle');
let selectedLanguage='en';
try{selectedLanguage=localStorage.getItem('portfolio-language')||'en';}catch(error){}
languageToggle.addEventListener('click',()=>{selectedLanguage=selectedLanguage==='en'?'id':'en';setLanguage(selectedLanguage);});
if(selectedLanguage==='id')setLanguage('id');


// Light / dark theme preference
const themeToggle=document.getElementById('theme-toggle');
const themeIcon=themeToggle.querySelector('span');
function setTheme(theme){
 const isDark=theme==='dark';
 document.documentElement.dataset.theme=theme;
 themeIcon.textContent=isDark?'☀':'☾';
 themeToggle.setAttribute('aria-label',isDark?'Switch to light mode':'Switch to dark mode');
 themeToggle.title=isDark?'Switch to light mode':'Switch to dark mode';
 const themeColor=document.querySelector('meta[name="theme-color"]');
 if(themeColor)themeColor.content=isDark?'#111b28':'#f7f9fc';
 try{localStorage.setItem('portfolio-theme',theme);}catch(error){}
}
let selectedTheme='light';
try{selectedTheme=localStorage.getItem('portfolio-theme')||'light';}catch(error){}
setTheme(selectedTheme);
themeToggle.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
