// Navigation
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));
document.getElementById('year').textContent=new Date().getFullYear();

// Gallery lightbox
const lightbox=document.getElementById('lightbox');
const lightboxImage=lightbox.querySelector('img');
let lastFocusedGalleryItem=null;
document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>{lastFocusedGalleryItem=item;lightboxImage.src=item.dataset.full;lightboxImage.alt=item.querySelector('img').alt;document.body.classList.add('lightbox-active');lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');lightbox.querySelector('.lightbox-close').focus();}));
function closeLightbox(){if(!lightbox.classList.contains('open'))return;lightbox.classList.remove('open');document.body.classList.remove('lightbox-active');lastFocusedGalleryItem?.focus();lightbox.setAttribute('aria-hidden','true');lightboxImage.removeAttribute('src');}
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener('keydown',event=>{if(!lightbox.classList.contains('open')){if(event.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';menuButton.focus();}return;}if(event.key==='Escape'){event.preventDefault();closeLightbox();}if(event.key==='Tab'){event.preventDefault();lightbox.querySelector('.lightbox-close').focus();}});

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
 '#experience .timeline-item:nth-child(4) .org':['PT Angkasa Pura II Tbk — Proyek ILS | Bandara Internasional Soekarno-Hatta'],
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
 '.project-card:nth-child(4) .project-info p:not(.project-type)':['Menyusun gambar AutoCAD untuk jalur kabel dari gardu teknis menuju area landasan pacu untuk PT Angkasa Pura II Tbk dalam penugasan freelance jangka pendek.'],
 '.project-card:nth-child(6) .project-type':['KEWASITAN OLAHRAGA · 11 MAR 2023'],
 '.project-card:nth-child(6) h3':['Wasit & Hakim Tinju — Jakarta Boxing Open (JBO)'],
 '.project-card:nth-child(6) .project-info p:not(.project-type)':['Bertugas sebagai wasit dan hakim pada ajang tinju Jakarta Boxing Open 2023 di Jakarta, Indonesia.'],
 '.project-card:nth-child(6) .project-tags span':['Wasit','Hakim','Kewasitan Acara'],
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
 '.project-card:nth-child(6) .project-tags span':['Wasit','Hakim','Kewasitan Acara'],
});
// Translate image alt text and accessible labels without replacing image contents.
const idAttributes = {
 '.hero-visual img': {alt:['Foto formal Vicky Ibnu Bayanaka']},
 '.project-card:nth-child(1) img': {alt:['Renovasi gedung perkantoran yang sedang berlangsung']},
 '.project-card:nth-child(2) img': {alt:['Observasi teknis lapangan di area terbuka']},
 '.project-card:nth-child(3) img': {alt:['Rapat koordinasi proyek']},
 '.project-card:nth-child(4) img': {alt:['Penggambaran jalur kabel AutoCAD untuk proyek ILS bandara']},
 '.gallery-item img': {alt:["Inspeksi interior gedung bersama tim ICON PLUS","Koordinasi lapangan luar ruangan bersama tim ICON PLUS","Peninjauan area pintu masuk gedung ICON PLUS","Observasi bagian luar gedung ICON PLUS","Dokumentasi tim selama kegiatan ICON PLUS","Pengarahan dan diskusi kunjungan PLTS Cilegon","Kunjungan ke Pusat Keselamatan PLTS Cilegon","Observasi fasilitas pembangkit di Cilegon","Dokumentasi tim kunjungan PLTS Cilegon","Petugas pertandingan di sisi ring Jakarta Boxing Open","Ofisial dan juri Jakarta Boxing Open","Dokumentasi bersama ofisial acara","Aktivitas di ring tinju selama acara","Wasit mengawasi pertandingan tinju","Wasit mengamati petinju selama pertandingan","Wasit dan petinju di Jakarta Boxing Open"]},
 '.gallery-item': {'aria-label':["Lihat foto inspeksi interior ICON PLUS","Lihat foto koordinasi luar ruang ICON PLUS","Lihat foto peninjauan pintu masuk ICON PLUS","Lihat foto eksterior gedung ICON PLUS","Lihat foto dokumentasi tim ICON PLUS","Lihat foto pengarahan PLTS Cilegon","Lihat foto Pusat Keselamatan PLTS Cilegon","Lihat foto fasilitas PLTS Cilegon","Lihat foto tim kunjungan PLTS Cilegon","Lihat foto petugas ring JBO","Lihat foto ofisial dan juri JBO","Lihat foto dokumentasi ofisial JBO","Lihat foto aktivitas ring JBO","Lihat foto pengawasan pertandingan JBO","Lihat foto wasit di ring JBO","Lihat foto pertandingan JBO"]},
 '#lightbox img': {alt:['Dokumentasi proyek yang diperbesar']}
};
idAttributes['.project-card:nth-child(5) img']={alt:['Pengujian kuat tekan sampel agregat kasar buatan berbasis geopolimer']};
idAttributes['.project-card:nth-child(6) img']={alt:['Wasit tinju bertugas selama Jakarta Boxing Open 2023']};
const originalAttributes = new Map();
Object.entries(idAttributes).forEach(([selector, attributes]) => {
 const nodes=Array.from(document.querySelectorAll(selector));
 originalAttributes.set(selector,nodes.map(node=>Object.fromEntries(Object.keys(attributes).map(attr=>[attr,node.getAttribute(attr)]))));
});
const originalTitle=document.title;
const originalDescription=document.querySelector('meta[name="description"]').content;


const zhText={".nav a":["关于","经历","技能","项目","证书","联系"],".hero .eyebrow":["土木工程作品集"],".hero-lead":["土木工程专业毕业生，专注于建筑设计、施工项目支持、现场勘察和职业安全。"],".hero-actions .primary":["查看项目 <span>↗</span>"],".hero-actions .text-link":["联系我 <span>→</span>"],".hero-meta span":["📍 印度尼西亚西苏门答腊省巴东","欢迎职业发展机会"],".intro-strip p":["结合技术制图、项目文件和现场实践，为基础设施项目提供实用支持。"],".intro-strip span":["01 / 个人简介"],"#about .eyebrow":["01 — 关于我"],"#about h2":["以实践视角<br><span>开展工程工作。</span>"],".about-copy .large-copy":["我毕业于印度尼西亚PLN理工学院土木工程专业，拥有机场电缆线路AutoCAD制图、建筑改造设计、施工文件管理、项目行政及现场勘察经验。"],".about-copy p:nth-child(2)":["我的工作涉及详细工程设计（DED）和技术图纸、建筑可视化、现场测量、工程量计算、成本估算与进度计划支持，以及施工安全观察。我具备施工安全能力认证，并关注基础设施发展和可再生能源项目。"],".about-tags span":["建筑设计","项目行政","施工安全","现场勘察"],"#experience .eyebrow":["02 — 工作经历"],"#experience h2":["在实践中<br><span>学习与成长。</span>"],"#experience .timeline-item:nth-child(1) h3":["芝勒贡太阳能电站（PLTS）— 现场参访与勘察"],"#experience .timeline-item:nth-child(1) li":["观察大型可再生能源设施的职业健康安全（K3）措施及配套结构。","记录现场观察结果并参与技术协调。"],"#experience .timeline-item:nth-child(2) h3":["办公楼工作人员 — 实习"],"#experience .timeline-item:nth-child(2) li":["使用AutoCAD和SketchUp为办公楼改造项目编制详细工程设计（DED）及施工图。","支持技术可视化和办公空间规划。","与资产管理团队协调建筑维护及基础设施开发。"],"#experience .timeline-item:nth-child(3) h3":["综合实习"],"#experience .timeline-item:nth-child(3) li":["进行现场测量、工程量计算及改造工程监测。","编制并审核工程预算（RAB）、S曲线及项目进度计划。","协助编制合同变更报告和定期报告。"],"#experience .timeline-item:nth-child(4) h3":["自由职业AutoCAD制图员 — ILS项目"],"#experience .timeline-item:nth-child(4) .org":["PT Angkasa Pura II Tbk — ILS项目 | 苏加诺-哈达国际机场"],"#experience .timeline-item:nth-child(4) li":["绘制从技术变电站至跑道区域的电缆线路AutoCAD图纸。","根据项目要求协助完成电缆线路布局制图。"],"#experience .timeline-item:nth-child(5) h3":["拳击裁判与评审 — 雅加达拳击公开赛（JBO）"],"#experience .timeline-item:nth-child(5) li":["担任2023年雅加达拳击公开赛的裁判与评审。"],"#education .eyebrow":["03 — 教育背景"],"#education h2":["学术<br><span>基础。</span>"],"#education .education-card:nth-child(1) h3":["土木工程学士"],"#education .education-card:nth-child(2) h3":["建筑建模与信息设计"],"#skills .eyebrow":["04 — 专业技能"],"#skills h2":["将构想转化为<br><span>工程细节的工具。</span>"],".dark-intro":["本作品集展示的软件及专业技术领域。"],".skill-group:nth-child(1) h3":["设计与建模"],".skill-group:nth-child(2) h3":["办公效率与沟通"],".skill-group:nth-child(3) h3":["专业方向"],".skill-group:nth-child(3) .skill-pills span":["施工安全（K3）","详细工程设计与技术制图","预算与工程量计算","项目进度安排","现场勘察"],".skill-note":["软件熟练程度：中级至高级。"],"#projects .eyebrow":["05 — 项目与作品集"],"#projects h2":["精选现场工作<br><span>与项目经验。</span>"],".project-card:nth-child(1) h3":["办公楼改造"],".project-card:nth-child(1) .project-info p:not(.project-type)":["支持PLN Icon Plus办公设施改造项目的详细工程设计、技术图纸、三维可视化及空间规划。"],".project-card:nth-child(2) h3":["芝勒贡太阳能电站现场参访"],".project-card:nth-child(2) .project-info p:not(.project-type)":["在可再生能源项目现场观察配套结构、施工安全措施及现场协调。"],".project-card:nth-child(3) h3":["基础设施改造与项目行政"],".project-card:nth-child(3) .project-info p:not(.project-type)":["参与现场测量、工程量计算、预算审核、进度安排及合同进度文件管理。"],".project-card:nth-child(4) h3":["ILS电缆线路制图 — 苏加诺-哈达机场"],".project-card:nth-child(4) .project-info p:not(.project-type)":["为PT Angkasa Pura II Tbk使用AutoCAD绘制从技术变电站至跑道区域的电缆线路图。"],".project-card:nth-child(6) h3":["拳击裁判与评审 — 雅加达拳击公开赛（JBO）"],".project-card:nth-child(6) .project-info p:not(.project-type)":["在印度尼西亚雅加达举行的2023年雅加达拳击公开赛中担任裁判与评审。"],".project-card:nth-child(6) .project-tags span":["裁判","评审","赛事执裁"],".gallery-heading h3":["现场记录"],".gallery-heading p":["实习及项目现场勘察活动的精选照片。"],"#credentials .eyebrow":["06 — 证书与成就"],"#credentials h2":["支持专业能力的<br><span>资历与证书。</span>"],"#contact .eyebrow":["07 — 联系方式"],".contact-main h2":["携手创造<br><span>有意义的成果。</span>"],".contact-main>p:not(.eyebrow)":["欢迎洽谈职业机会、合作，以及土木工程、施工、安全和基础设施发展相关交流。"],".button.light":["发送电子邮件 ↗"],".contact-details a:nth-child(1) span":["电话 / WhatsApp"],".contact-details a:nth-child(2) span":["电子邮件"],".contact-details a:nth-child(3) span":["LinkedIn"],".contact-details div span":["所在地"],".contact-details div":["<span>所在地</span>印度尼西亚西苏门答腊省巴东"],"footer>a:last-child":["返回顶部 ↑"]};

Object.assign(zhText,{
 '.timeline-date':['2026年3月—5月','2025年11月—2026年5月','2024年9月—2025年1月','2023年10月 · 2周','2023年3月11日'],
 '.project-card:nth-child(1) .project-type':['建筑设计 · 2025年11月—2026年5月'],
 '.project-card:nth-child(2) .project-type':['现场勘察 · 2026年3月—5月'],
 '.project-card:nth-child(3) .project-type':['项目支持 · 2024年9月—2025年1月'],
 '.project-card:nth-child(4) .project-type':['技术制图 · 2023年10月'],
 '.project-card:nth-child(6) .project-type':['体育赛事裁判 · 2023年3月11日'],
 '.credential-list article:nth-child(1) h3':['施工安全主管 — 五级能力认证'],
 '.credential-list article:nth-child(1) p':['BNSP · LSP Katiga Konstruksi Indonesia / LPJK · 五级能力 · 2025年'],
 '.credential-list article:nth-child(2) h3':['建筑制图员 — II级'],
 '.credential-list article:nth-child(2) p':['印尼建筑服务发展局（LPJK）· 2021年 · 证书有效期至2024年6月'],
 '.credential-list article:nth-child(3) h3':['Microsoft Office 专家 — Excel 2019 Associate'],
 '.credential-list article:nth-child(3) p':['Microsoft · 2025年7月26日'],
 '.credential-list article:nth-child(4) h3':['英语语言测试（ELT）'],
 '.credential-list article:nth-child(4) p':['PLN理工学院语言发展中心 · 换算分数560 · CEFR B2 · 2024年12月19日'],
 '.credential-list article:nth-child(5) h3':['地区级拳击裁判与评审'],
 '.credential-list article:nth-child(5) p':['PERTINA雅加达特区省级委员会 · 2022年11月 · 合格'],
 '.credential-list article:nth-child(6) h3':['起重机吊装基础与安全培训（AutoCAD及Inventor模拟）'],
 '.credential-list article:nth-child(6) p':['Global Courses · 2024年11月9日至10日'],
 '.credential-list article:nth-child(7) h3':['Essential Skills — 数字颠覆与转型'],
 '.credential-list article:nth-child(7) p':['GNIK与印度尼西亚人力部合作 · 2026年2月9日 · 得分100'],
 '.credential-list article:nth-child(8) h3':['Essential Skills — 自我效能'],
 '.credential-list article:nth-child(8) p':['GNIK · 2026年2月12日 · 得分100'],
 '.credential-list article:nth-child(9) h3':['数字技能：数字营销'],
 '.credential-list article:nth-child(9) p':['Accenture · FutureLearn · 2024年11月5日 · 得分92%'],
 '.credential-list article:nth-child(10) h3':['PLN优秀奖学金获得者 — 2022届'],
 '.credential-list article:nth-child(10) p':['PLN理工学院 / PT PLN（Persero）· 2024/2025学年'],
 '.credential-list article:nth-child(11) h3':['学生管理技能培训 — 预基础级（LKMM Pra-TD）'],
 '.credential-list article:nth-child(11) p':['PLN理工学院土木工程学生协会 · 2021年2月4日至7日 · 合格'],
 '.credential-list article:nth-child(12) h3':['土木工程系列讲座第100场 — PEB Lite轻型钢结构'],
 '.credential-list article:nth-child(12) p':['Sipilpedia Academy · 2024年11月22日 · 3学时'],
 '.credential-list article:nth-child(13) h3':['土木工程系列讲座第101场 — 建筑预制系统的应用'],
 '.credential-list article:nth-child(13) p':['Sipilpedia Academy · 2024年11月29日 · 3学时']
});
const jaText={".nav a":["プロフィール","経歴","スキル","プロジェクト","資格","連絡先"],".hero .eyebrow":["土木工学ポートフォリオ"],".hero-lead":["建築設計、建設プロジェクト支援、現場確認、労働安全を専門とする土木工学科卒業生です。"],".hero-actions .primary":["プロジェクトを見る <span>↗</span>"],".hero-actions .text-link":["お問い合わせ <span>→</span>"],".hero-meta span":["📍 インドネシア・西スマトラ州パダン","新しい仕事の機会を歓迎します"],".intro-strip p":["技術図面、プロジェクト文書、現場での学びを組み合わせ、実践的なインフラソリューションを支援します。"],".intro-strip span":["01 / プロフィール"],"#about .eyebrow":["01 — 私について"],"#about h2":["実践的な視点を<br><span>大切にするエンジニアリング。</span>"],".about-copy .large-copy":["Institut Teknologi PLNの土木工学科を卒業。空港ケーブルルートのAutoCAD作図、建物改修設計、施工書類、プロジェクト事務、現場確認の経験があります。"],".about-copy p:nth-child(2)":["詳細設計（DED）と技術図面の作成、建築ビジュアライゼーション、現場測量、数量計算、コスト見積もりや工程計画の支援、施工安全の確認に携わってきました。建設安全の能力認証を有し、インフラ開発と再生可能エネルギー事業に関心があります。"],".about-tags span":["建築設計","プロジェクト事務","建設安全","現場確認"],"#experience .eyebrow":["02 — 職務経験"],"#experience h2":["実務を通じて<br><span>学び、成長した場所。</span>"],"#experience .timeline-item:nth-child(1) h3":["チレゴン太陽光発電所（PLTS）— 現地訪問・現場確認"],"#experience .timeline-item:nth-child(1) li":["大規模再生可能エネルギー施設における労働安全衛生（K3）の取り組みと支持構造を確認。","現場確認の内容を記録し、技術調整に参加。"],"#experience .timeline-item:nth-child(2) h3":["オフィスビル担当 — インターンシップ"],"#experience .timeline-item:nth-child(2) li":["AutoCADとSketchUpを使用し、オフィス改修プロジェクトの詳細設計（DED）と施工図を作成。","技術ビジュアライゼーションと効率的な空間計画を支援。","資産管理チームと連携し、建物の保守とインフラ整備を支援。"],"#experience .timeline-item:nth-child(3) h3":["総合インターンシップ"],"#experience .timeline-item:nth-child(3) li":["現場測量、工事数量の計算、改修工事のモニタリングを実施。","工事予算（RAB）、Sカーブ、プロジェクト工程表の作成と確認。","契約変更報告書および定期報告書の作成を支援。"],"#experience .timeline-item:nth-child(4) h3":["フリーランスAutoCAD製図担当 — ILSプロジェクト"],"#experience .timeline-item:nth-child(4) .org":["PT Angkasa Pura II Tbk — ILSプロジェクト | スカルノ・ハッタ国際空港"],"#experience .timeline-item:nth-child(4) li":["技術変電所から滑走路エリアまでのケーブルルートをAutoCADで作図。","プロジェクト要件に沿ったケーブルルート配置図の作成を支援。"],"#experience .timeline-item:nth-child(5) h3":["ボクシング審判・ジャッジ — Jakarta Boxing Open（JBO）"],"#experience .timeline-item:nth-child(5) li":["2023年Jakarta Boxing Openで審判およびジャッジを担当。"],"#education .eyebrow":["03 — 学歴"],"#education h2":["学術的な<br><span>基盤。</span>"],"#education .education-card:nth-child(1) h3":["土木工学学士"],"#education .education-card:nth-child(2) h3":["建築モデリング・情報設計"],"#skills .eyebrow":["04 — 技術スキル"],"#skills h2":["アイデアを形にする<br><span>ためのツール。</span>"],".dark-intro":["このポートフォリオで紹介するソフトウェアと技術分野。"],".skill-group:nth-child(1) h3":["設計・モデリング"],".skill-group:nth-child(2) h3":["業務効率・コミュニケーション"],".skill-group:nth-child(3) h3":["技術分野"],".skill-group:nth-child(3) .skill-pills span":["建設安全（K3）","詳細設計・技術図面","予算・数量計算","工程管理","現場確認"],".skill-note":["ソフトウェア習熟度：中級〜上級。"],"#projects .eyebrow":["05 — プロジェクト・作品"],"#projects h2":["主な現場活動と<br><span>プロジェクト経験。</span>"],".project-card:nth-child(1) h3":["オフィスビル改修"],".project-card:nth-child(1) .project-info p:not(.project-type)":["PLN Icon Plusのオフィス施設改修において、詳細設計、技術図面、3Dビジュアライゼーション、空間計画を支援。"],".project-card:nth-child(2) h3":["チレゴン太陽光発電所の現地訪問"],".project-card:nth-child(2) .project-info p:not(.project-type)":["再生可能エネルギープロジェクトの現場で、支持構造、建設安全、現場調整を確認。"],".project-card:nth-child(3) h3":["インフラ改修・プロジェクト事務"],".project-card:nth-child(3) .project-info p:not(.project-type)":["現場測量、数量計算、予算確認、工程管理、契約進捗書類の作成に参加。"],".project-card:nth-child(4) h3":["ILSケーブルルート作図 — スカルノ・ハッタ空港"],".project-card:nth-child(4) .project-info p:not(.project-type)":["PT Angkasa Pura II Tbk向けに、技術変電所から滑走路エリアまでのケーブルルートをAutoCADで作図。"],".project-card:nth-child(6) h3":["ボクシング審判・ジャッジ — Jakarta Boxing Open（JBO）"],".project-card:nth-child(6) .project-info p:not(.project-type)":["インドネシア・ジャカルタで開催された2023年Jakarta Boxing Openで審判とジャッジを担当。"],".project-card:nth-child(6) .project-tags span":["審判","ジャッジ","大会運営"],".gallery-heading h3":["現場記録"],".gallery-heading p":["インターンシップと現場確認活動の写真。"],"#credentials .eyebrow":["06 — 資格・実績"],"#credentials h2":["専門性を支える<br><span>資格と実績。</span>"],"#contact .eyebrow":["07 — お問い合わせ"],".contact-main h2":["意義のあるものを<br><span>一緒につくりましょう。</span>"],".contact-main>p:not(.eyebrow)":["土木工学、建設、安全、インフラ開発に関する仕事の機会、協業、情報交換を歓迎します。"],".button.light":["メールを送る ↗"],".contact-details a:nth-child(1) span":["電話 / WhatsApp"],".contact-details a:nth-child(2) span":["メール"],".contact-details a:nth-child(3) span":["LinkedIn"],".contact-details div span":["所在地"],".contact-details div":["<span>所在地</span>インドネシア・西スマトラ州パダン"],"footer>a:last-child":["ページ上部へ ↑"]};
Object.assign(jaText,{
 '.timeline-date':['2026年3月〜5月','2025年11月〜2026年5月','2024年9月〜2025年1月','2023年10月 · 2週間','2023年3月11日'],
 '.project-card:nth-child(1) .project-type':['建築設計 · 2025年11月〜2026年5月'],
 '.project-card:nth-child(2) .project-type':['現場確認 · 2026年3月〜5月'],
 '.project-card:nth-child(3) .project-type':['プロジェクト支援 · 2024年9月〜2025年1月'],
 '.project-card:nth-child(4) .project-type':['技術製図 · 2023年10月'],
 '.project-card:nth-child(6) .project-type':['スポーツ審判 · 2023年3月11日'],
 '.credential-list article:nth-child(1) h3':['建設安全監督者 — レベル5技能認証'],
 '.credential-list article:nth-child(1) p':['BNSP · LSP Katiga Konstruksi Indonesia / LPJK · 技能レベル5 · 2025年'],
 '.credential-list article:nth-child(2) h3':['建築製図技術者 — クラスII'],
 '.credential-list article:nth-child(2) p':['インドネシア建設サービス開発機関（LPJK）· 2021年 · 証明書有効期限：2024年6月'],
 '.credential-list article:nth-child(3) h3':['Microsoft Office Specialist — Excel 2019 Associate'],
 '.credential-list article:nth-child(3) p':['Microsoft · 2025年7月26日'],
 '.credential-list article:nth-child(4) h3':['英語能力テスト（ELT）'],
 '.credential-list article:nth-child(4) p':['Institut Teknologi PLN言語開発センター · 換算スコア560 · CEFR B2 · 2024年12月19日'],
 '.credential-list article:nth-child(5) h3':['地域ボクシング審判・ジャッジ'],
 '.credential-list article:nth-child(5) p':['PERTINAジャカルタ特別州支部 · 2022年11月 · 合格'],
 '.credential-list article:nth-child(6) h3':['クレーン玉掛け基礎・安全（AutoCADおよびInventorシミュレーション）'],
 '.credential-list article:nth-child(6) p':['Global Courses · 2024年11月9日〜10日'],
 '.credential-list article:nth-child(7) h3':['Essential Skills — デジタル変革とディスラプション'],
 '.credential-list article:nth-child(7) p':['GNIK・インドネシア労働省協力 · 2026年2月9日 · スコア100'],
 '.credential-list article:nth-child(8) h3':['Essential Skills — 自己効力感'],
 '.credential-list article:nth-child(8) p':['GNIK · 2026年2月12日 · スコア100'],
 '.credential-list article:nth-child(9) h3':['デジタルスキル：デジタルマーケティング'],
 '.credential-list article:nth-child(9) p':['Accenture · FutureLearn · 2024年11月5日 · スコア92%'],
 '.credential-list article:nth-child(10) h3':['PLN優秀奨学金受給者 — 2022年度'],
 '.credential-list article:nth-child(10) p':['Institut Teknologi PLN / PT PLN（Persero）· 2024/2025年度'],
 '.credential-list article:nth-child(11) h3':['学生マネジメントスキル研修 — 基礎準備レベル（LKMM Pra-TD）'],
 '.credential-list article:nth-child(11) p':['Institut Teknologi PLN土木工学学生会 · 2021年2月4日〜7日 · 合格'],
 '.credential-list article:nth-child(12) h3':['土木工学ウェビナー第100回 — 軽量鉄骨構造 PEB Lite'],
 '.credential-list article:nth-child(12) p':['Sipilpedia Academy · 2024年11月22日 · 3学習時間'],
 '.credential-list article:nth-child(13) h3':['土木工学ウェビナー第101回 — 建築物へのプレキャスト工法の導入'],
 '.credential-list article:nth-child(13) p':['Sipilpedia Academy · 2024年11月29日 · 3学習時間']
});


Object.assign(zhText,{".education-card:nth-child(2) small":["建筑建模与信息设计"],".visual-caption span:last-child":["现场协调<br><small>建筑与基础设施</small>"],".floating-note span:last-child":["设计 · 项目支持<br>安全 · 现场工作"],"#experience .timeline-item:nth-child(1) .org":["PLN理工学院 · 印度尼西亚芝勒贡"],"#experience .timeline-item:nth-child(3) .org":["PT PLN（Persero）西苏门答腊配电控制执行单位（UP2D）"],"#experience .timeline-item:nth-child(4) .org":["苏加诺-哈达国际机场"],"#education .education-card:nth-child(1) small":["工程学学士（S.T.）· 2025年8月毕业"],"#education .education-card:nth-child(2) small":["建筑建模与信息设计"],"footer p":["© 2026 Vicky Ibnu Bayanaka. 用心打造。"]});
Object.assign(jaText,{".education-card:nth-child(2) small":["建築モデリング・情報設計"],".visual-caption span:last-child":["現場調整<br><small>建築・インフラ</small>"],".floating-note span:last-child":["設計 · プロジェクト支援<br>安全 · 現場作業"],"#experience .timeline-item:nth-child(1) .org":["Institut Teknologi PLN · インドネシア・チレゴン"],"#experience .timeline-item:nth-child(3) .org":["PT PLN（Persero）西スマトラ配電制御部門（UP2D）"],"#experience .timeline-item:nth-child(4) .org":["スカルノ・ハッタ国際空港"],"#education .education-card:nth-child(1) small":["工学士（S.T.）· 2025年8月卒業"],"#education .education-card:nth-child(2) small":["建築モデリング・情報設計"],"footer p":["© 2026 Vicky Ibnu Bayanaka. 想いを込めて制作。"]});
Object.assign(zhText,{".credential-list article:nth-child(1) .credential-type":["专业"],".credential-list article:nth-child(2) .credential-type":["专业"],".credential-list article:nth-child(3) .credential-type":["认证"],".credential-list article:nth-child(4) .credential-type":["语言"],".credential-list article:nth-child(5) .credential-type":["体育裁判"],".credential-list article:nth-child(6) .credential-type":["技术培训"],".credential-list article:nth-child(7) .credential-type":["课程"],".credential-list article:nth-child(8) .credential-type":["课程"],".credential-list article:nth-child(9) .credential-type":["课程"],".credential-list article:nth-child(10) .credential-type":["成就"],".credential-list article:nth-child(11) .credential-type":["培训"],".credential-list article:nth-child(12) .credential-type":["网络研讨会"],".credential-list article:nth-child(13) .credential-type":["网络研讨会"]});
Object.assign(jaText,{".credential-list article:nth-child(1) .credential-type":["専門資格"],".credential-list article:nth-child(2) .credential-type":["専門資格"],".credential-list article:nth-child(3) .credential-type":["認定"],".credential-list article:nth-child(4) .credential-type":["語学"],".credential-list article:nth-child(5) .credential-type":["スポーツ審判"],".credential-list article:nth-child(6) .credential-type":["技術研修"],".credential-list article:nth-child(7) .credential-type":["講座"],".credential-list article:nth-child(8) .credential-type":["講座"],".credential-list article:nth-child(9) .credential-type":["講座"],".credential-list article:nth-child(10) .credential-type":["実績"],".credential-list article:nth-child(11) .credential-type":["研修"],".credential-list article:nth-child(12) .credential-type":["ウェビナー"],".credential-list article:nth-child(13) .credential-type":["ウェビナー"]});

const projectSectionExtraTranslations={
 id:{
  '.project-card:nth-child(1) .project-type':['DESAIN BANGUNAN · NOV 2025 — MEI 2026'],
  '.project-card:nth-child(2) .project-type':['OBSERVASI LAPANGAN · MAR — MEI 2026'],
  '.project-card:nth-child(3) .project-type':['DUKUNGAN PROYEK · SEP 2024 — JAN 2025'],
  '.project-card:nth-child(4) .project-type':['PENGGAMBARAN TEKNIS · OKT 2023'],
  '.project-card:nth-child(6) .project-type':['KEWASITAN OLAHRAGA · 11 MAR 2023'],
  '.project-card:nth-child(1) .project-tags span':['AutoCAD','SketchUp','DED'],
  '.project-card:nth-child(2) .project-tags span':['K3','Observasi Lapangan'],
  '.project-card:nth-child(3) .project-tags span':['RAB','Kurva-S','Pelaporan'],
  '.project-card:nth-child(4) .project-tags span':['AutoCAD','Gambar Teknis','Infrastruktur Bandara'],
  '.gallery-heading h3':['Dokumentasi Lapangan'],
  '.gallery-heading p':['Pilihan foto dari kegiatan magang dan observasi lokasi.'],
  '.gallery-project-title':['ICON PLUS · 5 FOTO','PLTS CILEGON · 4 FOTO','RENOVASI INFRASTRUKTUR & ADMINISTRASI · 6 FOTO','WASIT & HAKIM TINJU — JAKARTA BOXING OPEN (JBO) · 7 FOTO'],
  '.gallery-project-description':['','', 'Dokumentasi kegiatan kerja magang, meliputi inspeksi lapangan, pemeriksaan panel, pengawasan pekerjaan, serta pemantauan proses renovasi infrastruktur.','Dokumentasi pengalaman sebagai perangkat pertandingan dalam kegiatan Jakarta Boxing Open, meliputi pengawasan pertandingan di atas ring dan dokumentasi kegiatan bersama ofisial.'],
  '.gallery-item span':['Inspeksi interior gedung','Koordinasi lapangan luar ruang','Peninjauan pintu masuk gedung','Observasi eksterior gedung','Dokumentasi tim','Pengarahan dan diskusi','Kunjungan Pusat Keselamatan','Fasilitas pembangkit','Dokumentasi kunjungan','Petugas di sisi ring','Ofisial dan juri','Dokumentasi ofisial','Aktivitas di ring tinju','Pengawasan pertandingan','Wasit di dalam ring','Dokumentasi pertandingan','Inspeksi lokasi','Pemeriksaan panel listrik','Pengawasan lapangan','Renovasi pasangan bata','Renovasi interior','Progres renovasi','Petugas pertandingan di sisi ring','Ofisial dan juri','Dokumentasi ofisial','Aktivitas ring tinju','Pengawasan pertandingan','Wasit mengawasi pertandingan','Wasit di dalam ring','Dokumentasi kompetisi']
 },
 zh:{
  '.project-card:nth-child(1) .project-type':['建筑设计 · 2025年11月—2026年5月'],
  '.project-card:nth-child(2) .project-type':['现场勘察 · 2026年3月—5月'],
  '.project-card:nth-child(3) .project-type':['项目支持 · 2024年9月—2025年1月'],
  '.project-card:nth-child(4) .project-type':['技术制图 · 2023年10月'],
  '.project-card:nth-child(6) .project-type':['体育赛事裁判 · 2023年3月11日'],
  '.project-card:nth-child(1) .project-tags span':['AutoCAD','SketchUp','详细工程设计'],
  '.project-card:nth-child(2) .project-tags span':['施工安全','现场勘察'],
  '.project-card:nth-child(3) .project-tags span':['工程预算','S曲线','报告'],
  '.project-card:nth-child(4) .project-tags span':['AutoCAD','技术制图','机场基础设施'],
  '.gallery-heading h3':['现场记录'],
  '.gallery-heading p':['实习及现场勘察活动的精选照片。'],
  '.gallery-project-title':['ICON PLUS · 5张照片','芝勒贡太阳能电站 · 4张照片','基础设施改造与项目行政 · 6张照片','拳击裁判与评审 — 雅加达拳击公开赛（JBO）· 7张照片'],
  '.gallery-project-description':['','', '实习活动记录，包括现场检查、电气面板检查、施工监督及基础设施改造进度。','雅加达拳击公开赛执裁经历记录，包括擂台比赛监督及与赛事官员的合影。'],
  '.gallery-item span':['建筑内部检查','户外现场协调','建筑入口检查','建筑外部观察','团队合影','现场简报与讨论','安全中心参访','发电设施','现场参访记录','擂台边执裁','赛事官员与评审','官员合影','拳击擂台活动','比赛监督','擂台执裁','比赛记录','现场检查','电气面板检查','现场施工监督','砌体翻新','室内翻新','翻新进度','擂台边执裁','赛事官员与评审','官员合影','拳击擂台活动','比赛监督','裁判监督比赛','擂台执裁','赛事记录']
 },
 ja:{
  '.project-card:nth-child(1) .project-type':['建築設計 · 2025年11月〜2026年5月'],
  '.project-card:nth-child(2) .project-type':['現場確認 · 2026年3月〜5月'],
  '.project-card:nth-child(3) .project-type':['プロジェクト支援 · 2024年9月〜2025年1月'],
  '.project-card:nth-child(4) .project-type':['技術製図 · 2023年10月'],
  '.project-card:nth-child(6) .project-type':['スポーツ審判 · 2023年3月11日'],
  '.project-card:nth-child(1) .project-tags span':['AutoCAD','SketchUp','詳細設計'],
  '.project-card:nth-child(2) .project-tags span':['建設安全','現場確認'],
  '.project-card:nth-child(3) .project-tags span':['工事予算','Sカーブ','報告書'],
  '.project-card:nth-child(4) .project-tags span':['AutoCAD','技術図面','空港インフラ'],
  '.gallery-heading h3':['現場記録'],
  '.gallery-heading p':['インターンシップと現場確認活動の写真。'],
  '.gallery-project-title':['ICON PLUS · 5枚','チレゴン太陽光発電所 · 4枚','インフラ改修・プロジェクト事務 · 6枚','ボクシング審判・ジャッジ — Jakarta Boxing Open（JBO）· 7枚'],
  '.gallery-project-description':['','', 'インターンシップ活動の記録。現場点検、電気盤の確認、施工監督、インフラ改修の進捗確認を含みます。','Jakarta Boxing Openでの審判経験の記録。リング上の試合監督や大会関係者との記録写真を含みます。'],
  '.gallery-item span':['建物内部の点検','屋外現場調整','建物入口の確認','建物外観の確認','チーム写真','説明・打ち合わせ','セーフティセンター訪問','発電施設','現場訪問記録','リングサイドの審判','大会役員とジャッジ','大会関係者との記録','ボクシングリングの様子','試合の監督','リング上での審判','大会記録','現場点検','電気盤の確認','現場監督','組積造の改修','室内改修','改修の進捗','リングサイドの審判','大会役員とジャッジ','大会関係者との記録','ボクシングリングの様子','試合の監督','試合を監督する審判','リング上での審判','大会記録']
 }
};
Object.assign(idText,projectSectionExtraTranslations.id);
Object.assign(zhText,projectSectionExtraTranslations.zh);
Object.assign(jaText,projectSectionExtraTranslations.ja);


Object.assign(idText,{
 '#cv .eyebrow':['07 — DAFTAR RIWAYAT HIDUP'],
 '#cv .section-heading h2':['Profil profesional<br><span>dalam sekejap.</span>'],
 '#cv .cv-card > p:first-child':['CV utama yang ramah ATS ini mencakup pengalaman profesional, pendidikan, keterampilan teknis, penelitian akademik, sertifikasi, pelatihan, dan pencapaian.'],
 '#cv .cv-actions .button':['Lihat CV (Bahasa Indonesia) <span>↗</span>'],
 '#cv .cv-actions .text-link':['Cetak / Simpan sebagai PDF <span>→</span>'],
 '#cv .cv-note':['Diperbarui Desember 2026 · Padang, Sumatera Barat']
});
Object.assign(zhText,{
 '#cv .eyebrow':['07 — 个人简历'],
 '#cv .section-heading h2':['一览我的<br><span>职业简介。</span>'],
 '#cv .cv-card > p:first-child':['这份适合ATS系统的主要简历涵盖职业经历、教育背景、技术技能、学术研究、证书、培训及成就。'],
 '#cv .cv-actions .button':['查看简历（印度尼西亚语） <span>↗</span>'],
 '#cv .cv-actions .text-link':['打印 / 保存为PDF <span>→</span>'],
 '#cv .cv-note':['更新于2026年12月 · 印度尼西亚西苏门答腊省巴东']
});
Object.assign(jaText,{
 '#cv .eyebrow':['07 — 履歴書'],
 '#cv .section-heading h2':['ひと目でわかる<br><span>私の職務プロフィール。</span>'],
 '#cv .cv-card > p:first-child':['ATS対応のメイン履歴書には、職務経験、学歴、技術スキル、学術研究、資格、研修、実績を掲載しています。'],
 '#cv .cv-actions .button':['履歴書を見る（インドネシア語） <span>↗</span>'],
 '#cv .cv-actions .text-link':['印刷 / PDFとして保存 <span>→</span>'],
 '#cv .cv-note':['2026年12月更新 · インドネシア・西スマトラ州パダン']
});


Object.assign(idText,{
 '.nav a':['Tentang','Pengalaman','Keahlian','Proyek','Sertifikasi','CV','Kontak'],
 '.education-card:nth-child(1) p':['Institut Teknologi PLN'],
 '.education-card:nth-child(2) p':['SMK Negeri 1 Sumatera Barat'],
 '.gallery-project-title':['ICON PLUS · 5 FOTO','PLTS CILEGON · 4 FOTO','RENOVASI INFRASTRUKTUR & ADMINISTRASI · 6 FOTO','PENELITIAN GEOPOLIMER · 14 FOTO','WASIT & HAKIM TINJU — JAKARTA BOXING OPEN · 7 FOTO'],
 '.gallery-project-description':['','','Dokumentasi kegiatan magang, meliputi inspeksi lapangan, pemeriksaan panel listrik, pengawasan pekerjaan, dan pemantauan renovasi infrastruktur.','Dokumentasi laboratorium dari penelitian tugas akhir tentang agregat kasar buatan berbasis geopolimer abu terbang.','Dokumentasi pengalaman sebagai perangkat pertandingan Jakarta Boxing Open.'],
 '#contact .eyebrow':['08 — KONTAK']
});
Object.assign(zhText,{
 '.nav a':['关于','经历','技能','项目','证书','简历','联系'],
 '.education-card:nth-child(1) p':['PLN理工学院'],
 '.education-card:nth-child(2) p':['西苏门答腊第一职业高中'],
 '.gallery-project-title':['ICON PLUS · 5张照片','芝勒贡太阳能电站 · 4张照片','基础设施改造与项目行政 · 6张照片','地聚合物研究 · 14张照片','拳击裁判与评审 — 雅加达拳击公开赛 · 7张照片'],
 '.gallery-project-description':['','','实习活动记录，包括现场检查、电气面板检查、施工监督及基础设施改造进度。','关于粉煤灰基地聚合物人造粗骨料本科毕业研究的实验室记录。','雅加达拳击公开赛执裁经历记录。'],
 '#contact .eyebrow':['08 — 联系方式']
});
Object.assign(jaText,{
 '.nav a':['概要','職務経験','スキル','プロジェクト','資格','履歴書','連絡先'],
 '.education-card:nth-child(1) p':['Institut Teknologi PLN'],
 '.education-card:nth-child(2) p':['西スマトラ州立第1職業高校'],
 '.gallery-project-title':['ICON PLUS · 5枚','チレゴン太陽光発電所 · 4枚','インフラ改修・プロジェクト事務 · 6枚','ジオポリマー研究 · 14枚','ボクシング審判・ジャッジ — Jakarta Boxing Open · 7枚'],
 '.gallery-project-description':['','','インターンシップ活動の記録。現場点検、電気盤の確認、施工監督、インフラ改修の進捗確認を含みます。','フライアッシュ系ジオポリマー人工粗骨材に関する学士課程最終研究の実験記録です。','Jakarta Boxing Openでの審判経験の記録です。'],
 '#contact .eyebrow':['08 — お問い合わせ']
});


Object.assign(idText,{
 '.gallery-item span':['Inspeksi interior gedung','Koordinasi lapangan luar ruang','Peninjauan pintu masuk gedung','Observasi eksterior gedung','Dokumentasi tim','Pengarahan dan diskusi','Kunjungan Pusat Keselamatan','Fasilitas pembangkit','Dokumentasi kunjungan lapangan','Inspeksi lokasi','Pemeriksaan panel listrik','Pengawasan lapangan','Renovasi pasangan bata','Renovasi interior','Progres renovasi','Uji kuat tekan agregat — benda uji 1','Uji kuat tekan agregat — benda uji 2','Penghancuran agregat geopolimer secara manual','Agregat kasar buatan setelah dihancurkan','Mesin uji abrasi Los Angeles','Agregat setelah uji abrasi','Peralatan uji berat jenis','Ayakan analisis gradasi agregat','Pengeringan sampel agregat dalam oven','Pengujian menggunakan mesin pengayak','Peralatan uji waktu ikat','Sampel mortar geopolimer segar','Pengangkutan material abu terbang','Pengangkutan material abu terbang','Tugas wasit di sisi ring','Ofisial dan juri acara','Dokumentasi ofisial','Aktivitas di ring tinju','Pengawasan pertandingan','Tugas wasit di dalam ring','Dokumentasi kompetisi'],
 '.project-card:nth-child(6) h3':['Wasit & Hakim Tinju — Jakarta Boxing Open (JBO)'],
 '.project-card:nth-child(6) .project-info p:not(.project-type)':['Bertugas sebagai wasit dan hakim pada ajang Jakarta Boxing Open 2023 di Jakarta, Indonesia.']
});
Object.assign(zhText,{
 '.gallery-item span':['建筑内部检查','户外现场协调','建筑入口检查','建筑外部观察','团队合影','现场简报与讨论','安全中心参访','发电设施','现场参访记录','现场检查','电气面板检查','现场施工监督','砌体翻新','室内翻新','翻新进度','骨料抗压强度测试 — 试件1','骨料抗压强度测试 — 试件2','手工破碎地聚合物骨料','破碎后的人造粗骨料','洛杉矶磨耗试验机','磨耗试验后的骨料','比重测试设备','骨料级配分析筛','骨料样品烘干','振筛机试验','凝结时间测试设备','新拌地聚合物砂浆样品','粉煤灰材料运输','粉煤灰材料运输','擂台边执裁','赛事官员与评审','赛事官员合影','拳击擂台活动','比赛监督','擂台执裁','赛事记录'],
 '.project-card:nth-child(6) h3':['拳击裁判与评审 — 雅加达拳击公开赛（JBO）'],
 '.project-card:nth-child(6) .project-info p:not(.project-type)':['在印度尼西亚雅加达举行的2023年雅加达拳击公开赛中担任裁判与评审。']
});
Object.assign(jaText,{
 '.gallery-item span':['建物内部の点検','屋外現場調整','建物入口の確認','建物外観の確認','チーム写真','説明・打ち合わせ','セーフティセンター訪問','発電施設','現場訪問記録','現場点検','電気盤の確認','現場監督','組積造の改修','室内改修','改修の進捗','骨材の圧縮強度試験 — 試験体1','骨材の圧縮強度試験 — 試験体2','ジオポリマー骨材の手作業による破砕','破砕後の人工粗骨材','ロサンゼルス摩耗試験機','摩耗試験後の骨材','比重試験装置','骨材粒度分析用ふるい','骨材試料の乾燥','振とうふるい試験','凝結時間試験装置','フレッシュジオポリマーモルタル試料','フライアッシュ材料の運搬','フライアッシュ材料の運搬','リングサイドの審判','大会役員とジャッジ','大会関係者との記録','ボクシングリングの様子','試合の監督','リング上での審判','大会記録'],
 '.project-card:nth-child(6) h3':['ボクシング審判・ジャッジ — Jakarta Boxing Open（JBO）'],
 '.project-card:nth-child(6) .project-info p:not(.project-type)':['インドネシア・ジャカルタで開催された2023年Jakarta Boxing Openで審判とジャッジを担当。']
});


Object.assign(idText,{
 '.hero-actions .text-link':['Lihat CV (Bahasa Indonesia) <span>→</span>'],
 '.credential-list article:nth-child(2) p':['Lembaga Pengembangan Jasa Konstruksi (LPJK) · 2021'],
 '.nav a':['Tentang','Pengalaman','Keahlian','Proyek','Sertifikasi','CV','Kontak']
});
Object.assign(zhText,{
 '.hero-actions .text-link':['查看简历（印度尼西亚语） <span>→</span>'],
 '.credential-list article:nth-child(2) p':['印度尼西亚建筑服务发展局（LPJK）· 2021年'],
 '.nav a':['关于','经历','技能','项目','证书','简历','联系']
});
Object.assign(jaText,{
 '.hero-actions .text-link':['履歴書を見る（インドネシア語） <span>→</span>'],
 '.credential-list article:nth-child(2) p':['インドネシア建設サービス開発機関（LPJK）· 2021年'],
 '.nav a':['プロフィール','経歴','スキル','プロジェクト','資格','履歴書','連絡先']
});

Object.assign(idText,{"#experience .timeline-item:nth-child(1) h3":["PLTS Cilegon — Observasi Kajian Kelayakan"],"#experience .timeline-item:nth-child(1) .org":["PLTGU Cilegon · Institut Teknologi PLN"],"#experience .timeline-item:nth-child(1) li":["Mengamati kondisi bangunan dan area outfall untuk kajian kelayakan teknis dan finansial rencana pemasangan PLTS.","Mendokumentasikan kondisi eksisting serta mempelajari infrastruktur dan praktik K3."],".project-card:nth-child(2) h3":["Kajian Kelayakan PLTS Cilegon"],".project-card:nth-child(2) .project-info p:not(.project-type)":["Mengamati fasilitas eksisting dan area outfall di PLTGU Cilegon untuk mendukung kajian kelayakan teknis dan finansial rencana pemasangan PLTS."],".credential-list article:nth-child(14) h3":["BUMN Goes to Campus — ITPLN untuk BUMN"],".credential-list article:nth-child(14) p":["Institut Teknologi PLN · 2022 · Peserta"],".credential-list article:nth-child(14) .credential-type":["Pelatihan"],".gallery-project-description":["Dokumentasi renovasi infrastruktur.","Dokumentasi penelitian geopolimer.","Dokumentasi pengalaman sebagai wasit dan hakim Jakarta Boxing Open, termasuk pengawasan pertandingan dan dokumentasi bersama ofisial."]});
Object.assign(zhText,{"#experience .timeline-item:nth-child(1) h3":["芝勒贡光伏项目可行性研究 — 现场勘察"],"#experience .timeline-item:nth-child(1) .org":["PLTGU Cilegon · PLN理工学院"],"#experience .timeline-item:nth-child(1) li":["观察现有建筑及排水口区域，为计划建设的光伏项目提供技术与财务可行性研究支持。","记录现有状况，并了解基础设施及职业健康安全（K3）实践。"],".project-card:nth-child(2) h3":["芝勒贡光伏项目可行性研究"],".project-card:nth-child(2) .project-info p:not(.project-type)":["在PLTGU Cilegon观察现有设施及排水口区域，为计划建设的光伏项目提供技术和财务可行性研究支持。"],".credential-list article:nth-child(14) h3":["BUMN Goes to Campus — ITPLN 与国有企业"],".credential-list article:nth-child(14) p":["PLN理工学院 · 2022年 · 参与者"],".credential-list article:nth-child(14) .credential-type":["培训"],".gallery-project-description":["基础设施改造记录。","地聚合物研究记录。","雅加达拳击公开赛裁判与评审工作的记录，包括比赛监督及赛事官员合影。"]});
Object.assign(jaText,{"#experience .timeline-item:nth-child(1) h3":["チレゴン太陽光発電計画の実現可能性調査 — 現場確認"],"#experience .timeline-item:nth-child(1) .org":["PLTGU Cilegon · Institut Teknologi PLN"],"#experience .timeline-item:nth-child(1) li":["太陽光発電設備の設置計画に関する技術・財務面の実現可能性調査のため、既存建物と放水口周辺を確認。","既存状況を記録し、インフラおよび労働安全衛生（K3）の取り組みを学習。"],".project-card:nth-child(2) h3":["チレゴン太陽光発電計画の実現可能性調査"],".project-card:nth-child(2) .project-info p:not(.project-type)":["PLTGU Cilegonの既存施設と放水口周辺を確認し、太陽光発電設備の設置計画に関する技術・財務面の実現可能性調査を支援。"],".credential-list article:nth-child(14) h3":["BUMN Goes to Campus — ITPLNと国営企業"],".credential-list article:nth-child(14) p":["Institut Teknologi PLN · 2022年 · 参加者"],".credential-list article:nth-child(14) .credential-type":["研修"],".gallery-project-description":["インフラ改修の記録。","ジオポリマー研究の記録。","Jakarta Boxing Openでの審判・ジャッジ活動の記録。試合監督と大会関係者との記録写真を含みます。"]});
// Keep a pristine copy of every English text node so switching works both ways.
const originalContent=new Map();
const translationSelectors=[...new Set([...Object.keys(idText),...Object.keys(zhText),...Object.keys(jaText)])];
translationSelectors.forEach(selector=>{
 const nodes=Array.from(document.querySelectorAll(selector));
 originalContent.set(selector,nodes.map(node=>node.innerHTML));
});
function setLanguage(language){
 language=['en','id','zh','ja'].includes(language)?language:'en';
 const maps={en:null,id:idText,zh:zhText,ja:jaText};
 const map=maps[language]||null;
 translationSelectors.forEach(selector=>{
  const nodes=document.querySelectorAll(selector);
  nodes.forEach((node,index)=>{
   const translated=map&&map[selector];
   if(translated&&translated[index]!==undefined)node.innerHTML=translated[index];
   else {const originals=originalContent.get(selector)||[];if(originals[index]!==undefined)node.innerHTML=originals[index];}
  });
 });
 // Explicitly translate the infrastructure renovation gallery by its own project container.
 // This avoids relying on selector-wide array indexes shared with the other galleries.
 const infrastructureGallery=document.querySelectorAll('#projects .gallery-project')[2];
 if(infrastructureGallery){
  const infrastructureLabels={
   en:{title:'INFRASTRUCTURE RENOVATION & ADMINISTRATION · 6 PHOTOS',description:'Documentation of internship activities, including site inspections, electrical panel checks, work supervision, and monitoring of infrastructure renovation progress.'},
   id:{title:'RENOVASI INFRASTRUKTUR & ADMINISTRASI · 6 FOTO',description:'Dokumentasi kegiatan kerja magang, meliputi inspeksi lapangan, pemeriksaan panel, pengawasan pekerjaan, serta pemantauan proses renovasi infrastruktur.'},
   zh:{title:'基础设施改造与项目行政 · 6张照片',description:'实习活动记录，包括现场检查、电气面板检查、施工监督及基础设施改造进度。'},
   ja:{title:'インフラ改修・プロジェクト事務 · 6枚',description:'インターンシップ活動の記録。現場点検、電気盤の確認、施工監督、インフラ改修の進捗確認を含みます。'}
  };
  const labels=infrastructureLabels[language]||infrastructureLabels.en;
  const title=infrastructureGallery.querySelector('.gallery-project-title');
  const description=infrastructureGallery.querySelector('.gallery-project-description');
  if(title)title.textContent=labels.title;
  if(description)description.textContent=labels.description;
 }
 // Explicitly translate the geopolymer thesis documentation gallery.
 const geopolymerGallery=document.querySelector('#projects .geopolymer-gallery');
 if(geopolymerGallery){
  const geopolymerLabels={
   en:{title:'GEOPOLYMER RESEARCH · 14 PHOTOS',description:'Laboratory documentation from the completed undergraduate research on fly ash-based geopolymer artificial coarse aggregate.',caption:'Aggregate compressive strength test'},
   id:{title:'PENELITIAN GEOPOLYMER · 14 FOTO',description:'Dokumentasi laboratorium dari penelitian tugas akhir tentang agregat kasar buatan berbasis geopolymer fly ash.',caption:'Pengujian kuat tekan agregat'},
   zh:{title:'地聚合物研究 · 14 张照片',description:'关于粉煤灰基地聚合物人造粗骨料本科毕业研究的实验室记录。',caption:'骨料抗压强度测试'},
   ja:{title:'ジオポリマー研究 · 14枚の写真',description:'フライアッシュ系ジオポリマー人工粗骨材に関する学士課程最終研究の実験記録です。',caption:'骨材の圧縮強度試験'}
  };
  const labels=geopolymerLabels[language]||geopolymerLabels.en;
  const title=geopolymerGallery.querySelector('.gallery-project-title');
  const description=geopolymerGallery.querySelector('.gallery-project-description');
  const caption=geopolymerGallery.querySelector('.gallery-item span');
  if(title)title.textContent=labels.title;
  if(description)description.textContent=labels.description;
  // Keep the specimen-specific caption from the translation map.
 }
 // Explicitly translate the Field documentation heading and its explanatory sentence.
 const fieldDocumentation=document.querySelector('#projects .gallery-heading');
 if(fieldDocumentation){
  const fieldLabels={
   en:{title:'Field documentation',description:'Selected photos from internship and site observation activities.'},
   id:{title:'Dokumentasi Lapangan',description:'Kumpulan foto pilihan dari kegiatan magang dan observasi langsung di lokasi proyek.'},
   zh:{title:'现场记录',description:'精选实习活动及项目现场勘察照片。'},
   ja:{title:'現場記録',description:'インターンシップおよびプロジェクト現場確認活動から選んだ写真です。'}
  };
  const labels=fieldLabels[language]||fieldLabels.en;
  const title=fieldDocumentation.querySelector('h3');
  const description=fieldDocumentation.querySelector('p');
  if(title)title.textContent=labels.title;
  if(description)description.textContent=labels.description;
 }
 // Explicitly translate the Projects section heading as a stable fallback.
 const projectSectionHeading=document.querySelector('#projects .section-heading');
 if(projectSectionHeading){
  const eyebrow=projectSectionHeading.querySelector('.eyebrow');
  const heading=projectSectionHeading.querySelector('h2');
  const projectLabels={
   en:{eyebrow:'05 — PROJECTS & PORTFOLIO',heading:'Selected fieldwork<br><span>& project experience.</span>'},
   id:{eyebrow:'05 — PROYEK & PORTOFOLIO',heading:'Pilihan kegiatan lapangan<br><span>& pengalaman proyek.</span>'},
   zh:{eyebrow:'05 — 项目与作品集',heading:'精选现场工作<br><span>与项目经验。</span>'},
   ja:{eyebrow:'05 — プロジェクト・作品',heading:'主な現場活動と<br><span>プロジェクト経験。</span>'}
  };
  const labels=projectLabels[language]||projectLabels.en;
  if(eyebrow)eyebrow.textContent=labels.eyebrow;
  if(heading)heading.innerHTML=labels.heading;
 }
 Object.entries(idAttributes).forEach(([selector,attributes])=>{
  document.querySelectorAll(selector).forEach((node,index)=>Object.keys(attributes).forEach(attribute=>{
   if(language==='id'){const value=attributes[attribute][Math.min(index,attributes[attribute].length-1)];if(value!==undefined)node.setAttribute(attribute,value);}
   else {const original=originalAttributes.get(selector)?.[index]?.[attribute];if(original===null||original===undefined)node.removeAttribute(attribute);else node.setAttribute(attribute,original);}
  }));
 });
 // Use the actual translated caption for every gallery item's accessible name.
 const viewLabel={en:'View photo: ',id:'Lihat foto: ',zh:'查看照片：',ja:'写真を表示：'}[language];
 document.querySelectorAll('.gallery-item').forEach(item=>{const caption=item.querySelector('span').textContent;item.querySelector('img').alt=caption;item.setAttribute('aria-label',viewLabel+caption);});
 if(lastFocusedGalleryItem&&lightbox.classList.contains('open'))lightboxImage.alt=lastFocusedGalleryItem.querySelector('img').alt;
 const projectImageAlt={
  en:['Compressive strength test of the geopolymer artificial coarse aggregate sample','Boxing referee officiating during Jakarta Boxing Open 2023'],
  id:['Pengujian kuat tekan sampel agregat kasar buatan berbasis geopolimer','Wasit tinju bertugas selama Jakarta Boxing Open 2023'],
  zh:['地聚合物人造粗骨料样品抗压强度测试','在2023年雅加达拳击公开赛执裁的拳击裁判'],
  ja:['ジオポリマー人工粗骨材試料の圧縮強度試験','2023年Jakarta Boxing Openで審判を務める様子']
 };
 document.querySelector('.project-card:nth-child(5) img')?.setAttribute('alt',projectImageAlt[language][0]);
 document.querySelector('.project-card:nth-child(6) img')?.setAttribute('alt',projectImageAlt[language][1]);
 document.documentElement.lang=language==='zh'?'zh-CN':language;
 const titles={en:originalTitle,id:'Vicky Ibnu Bayanaka, S.T. | Teknik Sipil',zh:'Vicky Ibnu Bayanaka, S.T. | 土木工程',ja:'Vicky Ibnu Bayanaka, S.T. | 土木工学'};
 const descriptions={en:originalDescription,id:'Portofolio profesional Vicky Ibnu Bayanaka, lulusan Teknik Sipil dengan pengalaman desain bangunan, administrasi proyek, observasi lapangan, dan keselamatan konstruksi.',zh:'Vicky Ibnu Bayanaka的专业作品集，土木工程毕业生，具备建筑设计、项目行政、现场勘察及施工安全经验。',ja:'Vicky Ibnu Bayanakaのポートフォリオ。建築設計、プロジェクト事務、現場確認、建設安全の経験を持つ土木工学科卒業生。'};
 document.title=titles[language]||originalTitle;
 document.querySelector('meta[name="description"]').content=descriptions[language]||originalDescription;
 const labels={en:'EN / ID / 中文 / 日本語',id:'ID / EN / 中文 / 日本語',zh:'中文 / EN / ID / 日本語',ja:'日本語 / EN / ID / 中文'};
 languageToggle.textContent=labels[language]||labels.en;
 const languageNames={en:'Change language: English, Indonesian, Chinese, Japanese',id:'Ganti bahasa: Indonesia, Inggris, Mandarin, Jepang',zh:'切换语言：英语、印尼语、中文、日语',ja:'言語を切り替える：英語、インドネシア語、中国語、日本語'};
  languageToggle.setAttribute('aria-label',languageNames[language]||languageNames.en);
  const menuLabels={en:'Open navigation',id:'Buka navigasi',zh:'打开导航',ja:'ナビゲーションを開く'};
  menuButton.setAttribute('aria-label',menuLabels[language]||menuLabels.en);
  const themeLabels={en:['Switch to light mode','Switch to dark mode'],id:['Aktifkan mode terang','Aktifkan mode gelap'],zh:['切换到浅色模式','切换到深色模式'],ja:['ライトモードに切り替え','ダークモードに切り替え']};
  const themeText=themeLabels[language]||themeLabels.en;
  const isDark=document.documentElement.dataset.theme==='dark';
  const themeToggleButton=document.getElementById('theme-toggle');
  if(themeToggleButton){themeToggleButton.setAttribute('aria-label',isDark?themeText[0]:themeText[1]);themeToggleButton.title=isDark?themeText[0]:themeText[1];}
  const lightboxLabels={en:['Project photo preview','Close image'],id:['Pratinjau foto proyek','Tutup gambar'],zh:['项目照片预览','关闭图片'],ja:['プロジェクト写真のプレビュー','画像を閉じる']};
  const lightboxText=lightboxLabels[language]||lightboxLabels.en;
  lightbox.setAttribute('aria-label',lightboxText[0]);
  lightbox.querySelector('.lightbox-close').setAttribute('aria-label',lightboxText[1]);
  applyThesisTranslation(language);
 try{localStorage.setItem('portfolio-language',language);}catch(error){}
}
const languageToggle=document.getElementById('language-toggle');
const languageOrder=['en','id','zh','ja'];
let selectedLanguage='en';
try{selectedLanguage=localStorage.getItem('portfolio-language')||'en';}catch(error){}
languageToggle.addEventListener('click',()=>{selectedLanguage=languageOrder[(languageOrder.indexOf(selectedLanguage)+1)%languageOrder.length];setLanguage(selectedLanguage);});
setLanguage(selectedLanguage);


// Apply thesis translations whenever the selected language changes.
function applyThesisTranslation(language){
 const thesisProject=document.querySelector('#projects .project-thesis');
 if(!thesisProject)return;
 const thesisLabels={
  en:{type:'UNDERGRADUATE RESEARCH · 2025',title:'Geopolymer-Based Artificial Coarse Aggregate',description:'Completed undergraduate final project investigating the physical and mechanical characteristics of fly ash-based geopolymer artificial coarse aggregate. Compared NaOH molarities of 8M, 10M, 12M, and 14M through specific gravity, porosity, water absorption, compressive strength, and Los Angeles abrasion tests.',finding:'Key finding: The 10M mixture provided the best overall balance, with the lowest abrasion value of 67.30% among the tested variations.',tags:['Geopolymer','Fly Ash','Material Testing','Sustainable Construction']},
  id:{type:'PENELITIAN TUGAS AKHIR · 2025',title:'Agregat Kasar Buatan Berbasis Geopolimer',description:'Tugas akhir yang telah diselesaikan untuk mengkaji karakteristik fisik dan mekanis agregat kasar buatan berbasis geopolimer abu terbang (fly ash). Penelitian membandingkan molaritas NaOH 8M, 10M, 12M, dan 14M melalui pengujian berat jenis, porositas, penyerapan air, kuat tekan, dan abrasi Los Angeles.',finding:'Temuan utama: Campuran 10M memberikan keseimbangan karakteristik terbaik, dengan nilai abrasi terendah sebesar 67,30% di antara variasi yang diuji.',tags:['Geopolimer','Abu Terbang','Pengujian Material','Konstruksi Berkelanjutan']},
  zh:{type:'本科毕业研究 · 2025',title:'地聚合物基人造粗骨料',description:'已完成的本科毕业研究，探讨粉煤灰基地聚合物人造粗骨料的物理和力学特性。比较8M、10M、12M和14M氢氧化钠浓度，并进行比重、孔隙率、吸水率、抗压强度及洛杉矶磨耗试验。',finding:'主要结果：10M配比表现出最佳综合性能，在测试组中磨耗值最低，为67.30%。',tags:['地聚合物','粉煤灰','材料测试','可持续建筑']},
  ja:{type:'学士課程最終研究 · 2025',title:'ジオポリマー系人工粗骨材',description:'フライアッシュを基材とするジオポリマー人工粗骨材の物理的・力学的特性を調査した、修了済みの学士課程最終研究です。NaOH濃度8M、10M、12M、14Mを比較し、比重、空隙率、吸水率、圧縮強度、ロサンゼルス摩耗試験を実施しました。',finding:'主な結果：10M配合が最もバランスの取れた特性を示し、試験した配合の中で最も低い摩耗値67.30%を記録しました。',tags:['ジオポリマー','フライアッシュ','材料試験','持続可能な建設']}
 };
 const labels=thesisLabels[language]||thesisLabels.en;
 const type=thesisProject.querySelector('.project-type');
 const title=thesisProject.querySelector('h3');
 const paragraphs=thesisProject.querySelectorAll('.project-info p:not(.project-type)');
 const tags=thesisProject.querySelectorAll('.project-tags span');
 if(type)type.textContent=labels.type;
 if(title)title.textContent=labels.title;
 if(paragraphs[0])paragraphs[0].textContent=labels.description;
 if(paragraphs[1]){const match=labels.finding.match(/^([^:：]+)[:：]\s*(.*)$/);paragraphs[1].textContent='';if(match){const strong=document.createElement('strong');strong.textContent=match[1]+(language==='zh'||language==='ja'?'：':':');paragraphs[1].append(strong,' '+match[2]);}else paragraphs[1].textContent=labels.finding;}
 tags.forEach((tag,index)=>{if(labels.tags[index])tag.textContent=labels.tags[index];});
}
// Light / dark theme preference
const themeToggle=document.getElementById('theme-toggle');
const themeIcon=themeToggle?.querySelector('span');
function setTheme(theme){
 const isDark=theme==='dark';
 document.documentElement.dataset.theme=theme;
 if(themeIcon)themeIcon.textContent=isDark?'☀':'☾';
 if(themeToggle){const labels={en:['Switch to light mode','Switch to dark mode'],id:['Aktifkan mode terang','Aktifkan mode gelap'],zh:['切换到浅色模式','切换到深色模式'],ja:['ライトモードに切り替え','ダークモードに切り替え']};const text=(labels[document.documentElement.lang.split('-')[0]]||labels.en)[isDark?0:1];themeToggle.setAttribute('aria-label',text);themeToggle.title=text;themeToggle.setAttribute('aria-pressed',String(isDark));}
 const themeColor=document.querySelector('meta[name="theme-color"]');
 if(themeColor)themeColor.content=isDark?'#111b28':'#f7f9fc';
 try{localStorage.setItem('portfolio-theme',theme);}catch(error){}
}
let selectedTheme='light';
try{selectedTheme=localStorage.getItem('portfolio-theme')||'light';}catch(error){}
setTheme(selectedTheme==='dark'?'dark':'light');
if(themeToggle)themeToggle.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
