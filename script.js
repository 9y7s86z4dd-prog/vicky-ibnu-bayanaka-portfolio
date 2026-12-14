const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));
document.getElementById('year').textContent=new Date().getFullYear();
const lightbox=document.getElementById('lightbox');
const lightboxImage=lightbox.querySelector('img');
document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>{lightboxImage.src=item.dataset.full;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightboxImage.src='';}
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeLightbox();});

// Bilingual portfolio: Indonesian and English
const translations = {
 id: {
  '.nav a':['Tentang','Pengalaman','Keahlian','Proyek','Sertifikasi','Kontak'],
  '.hero .eyebrow':['PORTOFOLIO TEKNIK SIPIL'],
  '.hero-lead':['Lulusan Teknik Sipil yang berfokus pada desain bangunan, dukungan proyek konstruksi, observasi lapangan, dan keselamatan kerja.'],
  '.hero-actions .primary':['Lihat proyek ↗'],
  '.hero-actions .text-link':['Hubungi saya →'],
  '.hero-meta span':['📍 Padang, Sumatera Barat','Terbuka untuk peluang profesional'],
  '.visual-caption span:last-child':['Koordinasi lapangan<br><small>Bangunan & infrastruktur</small>'],
  '.floating-note span:last-child':['Desain · Dukungan Proyek<br>Keselamatan · Pekerjaan Lapangan'],
  '.intro-strip p':['Menggabungkan gambar teknis, dokumentasi proyek, dan pembelajaran lapangan untuk mendukung solusi infrastruktur yang aplikatif.'],
  '#about .eyebrow':['01 — TENTANG SAYA'],
  '#about h2':['Rekayasa dengan<br><span>perspektif praktis.</span>'],
  '.about-copy .large-copy':['Saya lulusan Teknik Sipil Institut Teknologi PLN dengan pengalaman menggambar AutoCAD untuk infrastruktur jalur kabel bandara, desain renovasi gedung, dokumentasi konstruksi, administrasi proyek, dan observasi lapangan.'],
  '.about-copy p:nth-child(2)':['Pengalaman saya mencakup penyusunan DED dan gambar teknis, visualisasi bangunan, pengukuran lapangan, perhitungan volume pekerjaan, dukungan estimasi biaya dan jadwal, serta pengamatan praktik keselamatan konstruksi. Saya juga memiliki kompetensi keselamatan konstruksi dan minat pada pengembangan infrastruktur serta proyek energi terbarukan.'],
  '.about-tags span':['Desain Bangunan','Administrasi Proyek','K3 Konstruksi','Observasi Lapangan'],
  '#experience .eyebrow':['02 — PENGALAMAN'],
  '#experience h2':['Tempat saya<br><span>belajar melalui praktik.</span>'],
  '#experience .timeline-item:nth-child(1) li':['Mengamati praktik keselamatan dan kesehatan kerja (K3) serta struktur pendukung pada instalasi energi terbarukan skala besar.','Mendokumentasikan hasil observasi lapangan dan berpartisipasi dalam koordinasi teknis lokasi.'],
  '#experience .timeline-item:nth-child(2) h3':['Staf Gedung Perkantoran — Magang'],
  '#experience .timeline-item:nth-child(2) .org':['PT Indonesia Comnets Plus (PLN Icon Plus)'],
  '#experience .timeline-item:nth-child(2) li':['Menyusun Detailed Engineering Design (DED) dan gambar kerja teknis menggunakan AutoCAD dan SketchUp untuk proyek renovasi kantor.','Mendukung visualisasi teknis dan perencanaan sirkulasi ruang yang efisien di fasilitas perusahaan.','Berkoordinasi dengan Tim Asset Management terkait pemeliharaan gedung dan pengembangan infrastruktur.'],
  '#experience .timeline-item:nth-child(3) h3':['Magang Umum'],
  '#experience .timeline-item:nth-child(3) .org':['PT PLN (Persero) UP2D Sumatera Barat'],
  '#experience .timeline-item:nth-child(3) li':['Melakukan pengukuran lapangan, perhitungan volume pekerjaan (data backup), dan pemantauan renovasi.','Menyusun dan meninjau Rencana Anggaran Biaya (RAB), kurva-S, serta jadwal proyek.','Mendukung penyusunan laporan pelaksanaan kontrak tambah-kurang (LPK) dan laporan berkala.'],
  '#experience .timeline-item:nth-child(4) h3':['Freelance Drafter AutoCAD — Proyek ILS'],
  '#experience .timeline-item:nth-child(4) .org':['Bandara Internasional Soekarno-Hatta'],
  '#experience .timeline-item:nth-child(4) li':['Menyusun gambar AutoCAD untuk jalur kabel dari gardu teknis menuju area landasan pacu.','Mendukung penggambaran teknis tata letak jalur kabel sesuai kebutuhan proyek.'],
  '#experience .timeline-item:nth-child(5) h3':['Wasit & Hakim Tinju — Jakarta Boxing Open (JBO)'],
  '#experience .timeline-item:nth-child(5) li':['Bertugas sebagai wasit dan hakim pada ajang tinju Jakarta Boxing Open 2023.'],
  '#education .eyebrow':['03 — PENDIDIKAN'],
  '#education h2':['Landasan<br><span>akademis.</span>'],
  '#education .education-card:nth-child(1) h3':['Sarjana Teknik Sipil'],
  '#education .education-card:nth-child(1) small':['Sarjana Teknik (S.T.) · Lulus Agustus 2025'],
  '#education .education-card:nth-child(2) h3':['Desain Pemodelan & Informasi Bangunan'],
  '#skills .eyebrow':['04 — KEAHLIAN TEKNIS'],
  '#skills h2':['Perangkat untuk<br><span>mewujudkan gagasan.</span>'],
  '.dark-intro':['Perangkat lunak dan bidang teknis yang ditampilkan dalam portofolio ini.'],
  '.skill-group:nth-child(1) h3':['Desain & Pemodelan'],
  '.skill-group:nth-child(2) h3':['Produktivitas & Komunikasi'],
  '.skill-group:nth-child(3) h3':['Fokus Teknis'],
  '.skill-pills span:nth-child(1)':['AutoCAD','Microsoft Excel','K3 Konstruksi'],
  '.skill-note':['Tingkat penguasaan perangkat lunak: Menengah hingga Mahir.'],
  '#projects .eyebrow':['05 — PROYEK & PORTOFOLIO'],
  '#projects h2':['Pilihan kegiatan lapangan<br><span>& pengalaman proyek.</span>'],
  '.project-card:nth-child(1) h3':['Renovasi Gedung Perkantoran'],
  '.project-card:nth-child(1) .project-info p:not(.project-type)':['Mendukung penyusunan DED, gambar teknis, visualisasi 3D, dan perencanaan tata ruang untuk renovasi fasilitas kantor PLN Icon Plus.'],
  '.project-card:nth-child(2) h3':['Kunjungan Lapangan PLTS Cilegon'],
  '.project-card:nth-child(2) .project-info p:not(.project-type)':['Mengamati struktur pendukung, praktik keselamatan konstruksi, dan koordinasi lapangan di lokasi proyek energi terbarukan.'],
  '.project-card:nth-child(3) h3':['Renovasi Infrastruktur & Administrasi'],
  '.project-card:nth-child(3) .project-info p:not(.project-type)':['Berkontribusi dalam pengukuran lapangan, perhitungan volume, peninjauan RAB, penjadwalan, dan dokumentasi progres kontrak.'],
  '.project-card:nth-child(4) h3':['Penggambaran Jalur Kabel ILS — Bandara Soekarno-Hatta'],
  '.project-card:nth-child(4) .project-info p:not(.project-type)':['Menyusun gambar AutoCAD untuk jalur kabel dari gardu teknis menuju area landasan pacu dalam penugasan freelance jangka pendek.'],
  '.project-card:nth-child(5) h3':['Wasit & Hakim Tinju — Jakarta Boxing Open (JBO)'],
  '.project-card:nth-child(5) .project-info p:not(.project-type)':['Bertugas sebagai wasit dan hakim pada ajang tinju Jakarta Boxing Open 2023 di Jakarta, Indonesia.'],
  '.gallery-heading h3':['Dokumentasi Lapangan'],
  '.gallery-heading p':['Pilihan foto dari kegiatan magang dan observasi lokasi.'],
  '#credentials .eyebrow':['06 — SERTIFIKASI & PENCAPAIAN'],
  '#credentials h2':['Kredensial yang<br><span>mendukung kompetensi.</span>'],
  '.credential-type':['Profesional','Profesional','Sertifikasi','Bahasa','Olahraga','Pelatihan teknis','Kursus','Kursus','Kursus','Pencapaian','Pelatihan','Webinar','Webinar'],
  '#contact .eyebrow':['07 — KONTAK'],
  '.contact-main h2':['Mari bangun<br><span>sesuatu yang bermakna.</span>'],
  '.contact-main>p:not(.eyebrow)':['Terbuka untuk peluang profesional, kolaborasi, dan diskusi terkait teknik sipil, konstruksi, keselamatan, serta pengembangan infrastruktur.'],
  '.button.light':['Kirim email ↗'],
  'footer p':['© '+new Date().getFullYear()+' Vicky Ibnu Bayanaka. Dibangun dengan tujuan.'],
  'footer>a:last-child':['Kembali ke atas ↑']
 },
 en: {}
};
function applyLanguage(lang){
 const dict=lang==='id'?translations.id:null;
 if(dict) Object.entries(dict).forEach(([selector,values])=>{
  const nodes=document.querySelectorAll(selector);
  if(!nodes.length)return;
  if(selector==='.credential-type'){nodes.forEach((node,i)=>{if(values[i])node.textContent=values[i];});return;}
  if(selector==='.skill-pills span:nth-child(1)')return;
  nodes.forEach((node,i)=>{const value=values[Math.min(i,values.length-1)];if(value!==undefined)node.innerHTML=value;});
 });
 document.documentElement.lang=lang;
 document.getElementById('language-toggle').textContent=lang==='id'?'ID / EN':'EN / ID';
 document.getElementById('language-toggle').setAttribute('aria-label',lang==='id'?'Switch to English':'Ganti ke Bahasa Indonesia');
 localStorage.setItem('portfolio-language',lang);
}
const languageButton=document.getElementById('language-toggle');
let currentLanguage=localStorage.getItem('portfolio-language')||'en';
languageButton.addEventListener('click',()=>{currentLanguage=currentLanguage==='en'?'id':'en';applyLanguage(currentLanguage);});
if(currentLanguage==='id')applyLanguage('id');


Object.assign(translations.id,{
 '#experience .timeline-item:nth-child(1) h3':['PLTS Cilegon — Kunjungan & Observasi Lapangan'],
 '#experience .timeline-item:nth-child(1) .org':['Institut Teknologi PLN · Cilegon, Indonesia'],
 '#projects .project-type':['DESAIN BANGUNAN · NOV 2025 — MEI 2026','OBSERVASI LAPANGAN · MAR — MEI 2026','DUKUNGAN PROYEK · SEP 2024 — JAN 2025','PENGGAMBARAN TEKNIS · OKT 2023','KEWASITAN OLAHRAGA · 11 MAR 2023'],
 '#credentials .credential-list article:nth-child(1) h3':['Supervisor K3 Konstruksi — Pengawas Keselamatan Konstruksi'],
 '#credentials .credential-list article:nth-child(1) p':['BNSP · LSP Katiga Konstruksi Indonesia / LPJK · Jenjang Kompetensi 5 · 2025'],
 '#credentials .credential-list article:nth-child(2) h3':['Drafter Arsitektur — Kelas II'],
 '#credentials .credential-list article:nth-child(2) p':['Lembaga Pengembangan Jasa Konstruksi (LPJK) · 2021 · Masa berlaku sertifikat berakhir Juni 2024'],
 '#credentials .credential-list article:nth-child(3) h3':['Microsoft Office Specialist — Excel 2019 Associate'],
 '#credentials .credential-list article:nth-child(3) p':['Microsoft · 26 Juli 2025'],
 '#credentials .credential-list article:nth-child(4) p':['Language Development Center, Institut Teknologi PLN · Skor Konversi 560 · CEFR B2 · 19 Desember 2024'],
 '#credentials .credential-list article:nth-child(5) h3':['Wasit & Hakim — Wasit Hakim Daerah'],
 '#credentials .credential-list article:nth-child(5) p':['Pengurus Provinsi PERTINA DKI Jakarta · November 2022 · Lulus'],
 '#credentials .credential-list article:nth-child(6) h3':['Dasar Rigging dan Keselamatan Pengangkatan Crane dengan Simulasi AutoCAD dan Inventor'],
 '#credentials .credential-list article:nth-child(6) p':['Global Courses · 9–10 November 2024'],
 '#credentials .credential-list article:nth-child(7) h3':['Essential Skills — Disrupsi & Transformasi Digital'],
 '#credentials .credential-list article:nth-child(7) p':['GNIK bekerja sama dengan Kementerian Ketenagakerjaan RI · 9 Februari 2026 · Nilai 100'],
 '#credentials .credential-list article:nth-child(8) h3':['Essential Skills — Efikasi Diri'],
 '#credentials .credential-list article:nth-child(8) p':['GNIK · 12 Februari 2026 · Nilai 100'],
 '#credentials .credential-list article:nth-child(9) h3':['Keterampilan Digital: Pemasaran Digital'],
 '#credentials .credential-list article:nth-child(9) p':['Accenture · FutureLearn · 5 November 2024 · Nilai 92%'],
 '#credentials .credential-list article:nth-child(10) h3':['Penerima Beasiswa Prestasi PLN — Angkatan 2022'],
 '#credentials .credential-list article:nth-child(10) p':['Institut Teknologi PLN / PT PLN (Persero) · Tahun Akademik 2024/2025'],
 '#credentials .credential-list article:nth-child(11) h3':['Latihan Keterampilan Manajemen Mahasiswa — Pra-Tingkat Dasar (LKMM Pra-TD)'],
 '#credentials .credential-list article:nth-child(11) p':['Himpunan Mahasiswa Teknik Sipil, Institut Teknologi PLN · 4–7 Februari 2021 · Lulus'],
 '#credentials .credential-list article:nth-child(12) h3':['Webinar Series Teknik Sipil Sesi 100 — Konstruksi Baja Ringan PEB Lite'],
 '#credentials .credential-list article:nth-child(12) p':['Sipilpedia Academy · 22 November 2024 · 3 jam pembelajaran'],
 '#credentials .credential-list article:nth-child(13) h3':['Webinar Series Teknik Sipil Sesi 101 — Implementasi Sistem Pracetak pada Bangunan Gedung'],
 '#credentials .credential-list article:nth-child(13) p':['Sipilpedia Academy · 29 November 2024 · 3 jam pembelajaran'],
 '.contact-details a:nth-child(1) span':['TELEPON / WHATSAPP'],
 '.contact-details a:nth-child(2) span':['EMAIL'],
 '.contact-details a:nth-child(3) span':['LINKEDIN'],
 '.contact-details div span':['LOKASI'],
 '.contact-details div':['LOKASI<br>Padang, Sumatera Barat, Indonesia'],
 '.gallery-item:nth-child(1)':['Lihat foto inspeksi kantor'],
 '.gallery-item:nth-child(2)':['Lihat foto tim PLTS Cilegon'],
 '.gallery-item:nth-child(3)':['Lihat foto fasilitas industri'],
 '.gallery-item:nth-child(4)':['Lihat foto tim magang']
});

const originalLanguageContent=new Map();
Object.keys(translations.id).forEach(selector=>{
 if(selector==='.skill-pills span:nth-child(1)')return;
 originalLanguageContent.set(selector,Array.from(document.querySelectorAll(selector)).map(node=>node.innerHTML));
});
function applyLanguage(lang){
 const isIndonesian=lang==='id';
 if(isIndonesian){
  Object.entries(translations.id).forEach(([selector,values])=>{
   if(selector==='.skill-pills span:nth-child(1)')return;
   const nodes=document.querySelectorAll(selector);
   nodes.forEach((node,i)=>{const value=values[Math.min(i,values.length-1)];if(value!==undefined)node.innerHTML=value;});
  });
 }else{
  originalLanguageContent.forEach((values,selector)=>{
   document.querySelectorAll(selector).forEach((node,i)=>{if(values[i]!==undefined)node.innerHTML=values[i];});
  });
 }
 document.documentElement.lang=lang;
 document.getElementById('language-toggle').textContent=lang==='id'?'ID / EN':'EN / ID';
 document.getElementById('language-toggle').setAttribute('aria-label',lang==='id'?'Switch to English':'Ganti ke Bahasa Indonesia');
 localStorage.setItem('portfolio-language',lang);
}
