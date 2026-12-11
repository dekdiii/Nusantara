const topics = [
  ["01", "Isu Aktual Budaya Lokal", "linear-gradient(160deg,#2f5a45,#102019)"],
  ["02", "Identitas Nasional", "linear-gradient(160deg,#c23a42,#3a0d12)"],
  [
    "03",
    "Revitalisasi Nilai Pancasila",
    "linear-gradient(160deg,#e0b44c,#4a3410)",
  ],
  ["04", "Etika Data", "linear-gradient(160deg,#2a5fb0,#0b1a33)"],
  ["05", "Literasi Anti-Hoaks", "linear-gradient(160deg,#a9232b,#2a0a10)"],
];
const mods = [
  "Pancasila Interactive",
  "Culture Explorer",
  "Fact Check Challenge",
  "Data Ethics Simulation",
];
const $ = (s, r = document) => r.querySelector(s);
$("#ttl").innerHTML = "Nusantara"
  .split("")
  .map((c) => `<span class="m"><i>${c}</i></span>`)
  .join("");
$("#modal .glass").insertAdjacentHTML(
  "beforeend",
  topics
    .map(([n, x], i) => `<button data-i="${i}">${n}  ${x}</button>`)
    .join(""),
);
const go = (id) => {
  const e = $(id);
  if (!e) return;
  if (window.__lenis) window.__lenis.scrollTo(e, { duration: 1.8 });
  else
    e.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "auto"
        : "smooth",
    });
};
document.querySelectorAll("[data-go]").forEach(
  (a) =>
    (a.onclick = (e) => {
      e.preventDefault();
      go(a.getAttribute("href"));
    }),
);
const M = $("#modal"),
  close = () => M.classList.remove("on");
$("#openM").onclick = () => {
  M.classList.add("on");
  $("#modal button").focus();
};
M.onclick = (e) => {
  if (e.target === M) close();
};
addEventListener("keydown", (e) => e.key === "Escape" && close());
M.querySelectorAll("button").forEach(
  (b) =>
    (b.onclick = () => {
      close();
      go("#materi");
      const c = document.querySelectorAll(".mcard")[b.dataset.i];
      setTimeout(() => {
        c.classList.remove("pulse");
        void c.offsetWidth;
        c.classList.add("pulse");
      }, 700);
    }),
);
const rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const W = (el) => {
  el.innerHTML = el.textContent
    .trim()
    .split(/\s+/)
    .map((w) => '<span class="w">' + w + "</span>")
    .join(" ");
};
if (window.gsap && !rm) {
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const pr = document.createElement("div");
  pr.className = "prog";
  pr.innerHTML = "<i></i>";
  document.body.appendChild(pr);
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (q) => {
      pr.firstChild.style.transform = "scaleY(" + q.progress + ")";
    },
  });
  gsap
    .timeline()
    .to(".veil", {
      opacity: 0,
      duration: 0.9,
      onComplete: () => $(".veil").remove(),
    })
    .from(
      "#garuda .emb",
      { scale: 0.8, opacity: 0, y: 60, duration: 1.6, ease: "power3.out" },
      0.2,
    )
    .from(
      "#ttl i",
      { yPercent: 110, duration: 1, stagger: 0.06, ease: "power4.out" },
      0.7,
    )
    .from(".rv", { opacity: 0, y: 24, duration: 0.9, stagger: 0.12 }, 1.2)
    .to(".bars i", { height: 0, duration: 1.7, ease: "power3.inOut" }, 0.4);
  const film = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "+=480%",
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      refreshPriority: 3,
    },
  });
  film
    .to(".l-sky", { scale: 1.35, yPercent: 6, duration: 9 }, 0)
    .to(".l-rays", { scale: 1.7, opacity: 0.95, duration: 9 }, 0)
    .to(".l-clouds", { xPercent: -14, duration: 9 }, 0)
    .to(".l-far", { yPercent: -12, scale: 1.35, duration: 9 }, 0)
    .to(".l-near", { yPercent: -14, scale: 1.8, duration: 9 }, 0)
    .to(".l-fog", { yPercent: -30, duration: 9 }, 0)
    .to(
      ".flagw",
      { xPercent: -16, yPercent: -34, rotation: -8, duration: 6 },
      0,
    )
    .to(".copy", { yPercent: -40, opacity: 0, duration: 1.6 }, 0)
    .fromTo(
      ".vert,.hint,.chip,.co,.star",
      { opacity: 1 },
      { opacity: 0, duration: 1.2, immediateRender: false },
      0,
    )
    .to(".mand", { rotation: 240, duration: 9 }, 0)
    .to("#garuda", { scale: 2.1, duration: 6, ease: "power1.inOut" }, 0)
    .to("#garuda", { scale: 11, duration: 3.2, ease: "power3.in" }, 6)
    .to("#garuda", { opacity: 0, duration: 1.2 }, 8)
    .to(".dim", { opacity: 1, duration: 1.5 }, 1.6)
    .to(".dim", { opacity: 0, duration: 1 }, 7.6)
    .fromTo(
      ".sl1",
      { opacity: 0, y: 80, filter: "blur(18px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.1,
        ease: "power2.out",
      },
      2.2,
    )
    .fromTo(
      ".sl2",
      { opacity: 0, y: 80, filter: "blur(18px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.1,
        ease: "power2.out",
      },
      3.4,
    )
    .fromTo(
      ".sl3",
      { opacity: 0, y: 80, filter: "blur(18px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.1,
        ease: "power2.out",
      },
      4.6,
    )
    .to(".stmt", { opacity: 0, scale: 1.12, duration: 1.2 }, 6.4)
    .fromTo(
      ".iris",
      { clipPath: "circle(0% at 27% 50%)" },
      { clipPath: "circle(150% at 27% 50%)", duration: 3, ease: "power2.in" },
      6.4,
    );
  // pointer parallax + 3D tilt
  const ls = [...document.querySelectorAll(".layer[data-d]")],
    g = $("#garuda");
  addEventListener("pointermove", (e) => {
    const x = e.clientX / innerWidth - 0.5,
      y = e.clientY / innerHeight - 0.5;
    ls.forEach((l) =>
      gsap.to(l, {
        x: -x * l.dataset.d * 2,
        y: -y * l.dataset.d,
        duration: 1.1,
        overwrite: "auto",
      }),
    );
    gsap.to(g, {
      rotationY: x * 16,
      rotationX: -y * 12,
      transformPerspective: 1000,
      duration: 1,
      overwrite: "auto",
    });
  });
}

if (window.gsap && !rm) {
  const k = innerWidth < 820 ? 0.5 : 1;
  gsap.utils.toArray(".ident [data-p]").forEach((el) => {
    const d = +el.dataset.p * 100 * k;
    gsap.fromTo(
      el,
      { y: -d },
      {
        y: d,
        ease: "none",
        scrollTrigger: {
          trigger: "#identitas",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  });
  document.querySelectorAll(".i-left .i-h .ln>span").forEach(W);
  gsap.fromTo(
    ".i-left .i-h .ln>span",
    { yPercent: 115 },
    {
      yPercent: 0,
      duration: 1.2,
      stagger: 0.13,
      ease: "power4.out",
      scrollTrigger: { trigger: ".i-left .i-h", start: "top 82%" },
    },
  );
  gsap.fromTo(
    ".i-left .i-h .w",
    { opacity: 0.14 },
    {
      opacity: 1,
      stagger: 0.12,
      ease: "none",
      scrollTrigger: {
        trigger: ".i-left",
        start: "top 78%",
        end: "top 18%",
        scrub: true,
      },
    },
  );
  gsap.fromTo(
    ".i-left .eyebrow,.i-left .i-body p,.i-left .facts>div,.i-left .more",
    { opacity: 0, y: 28 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: { trigger: ".i-body", start: "top 88%" },
    },
  );
  const sc = (tr, st, en) => ({ trigger: tr, start: st, end: en, scrub: true });
  gsap.fromTo(
    ".f-candi",
    { clipPath: "inset(100% 0% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      ease: "none",
      scrollTrigger: sc(".i-right", "top 88%", "top 30%"),
    },
  );
  gsap.fromTo(
    ".gold-frame",
    { opacity: 0 },
    {
      opacity: 1,
      ease: "none",
      scrollTrigger: sc(".i-right", "top 80%", "top 30%"),
    },
  );
  gsap.fromTo(
    ".dancer",
    { xPercent: 38, opacity: 0, scale: 0.88 },
    {
      xPercent: 0,
      opacity: 1,
      scale: 1,
      ease: "none",
      scrollTrigger: sc(".i-right", "top 80%", "top 25%"),
    },
  );
  gsap.fromTo(
    ".f-photo",
    { opacity: 0, yPercent: 45, rotationZ: -10 },
    {
      opacity: 1,
      yPercent: 0,
      rotationZ: 0,
      ease: "none",
      scrollTrigger: sc(".i-right", "top 75%", "top 25%"),
    },
  );
  gsap.to(".bgm", {
    rotation: 120,
    ease: "none",
    scrollTrigger: sc("#identitas", "top bottom", "bottom top"),
  });
  const pc = $(".f-photo");
  pc.onpointermove = (e) => {
    const r = pc.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(pc, {
      rotationY: x * 20,
      rotationX: -y * 20,
      transformPerspective: 700,
      duration: 0.4,
    });
  };
  pc.onpointerleave = () =>
    gsap.to(pc, { rotationX: 0, rotationY: 0, duration: 0.6 });
  gsap.fromTo(
    ".i-left .gl",
    { scaleX: 0 },
    {
      scaleX: 1,
      transformOrigin: "left",
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: { trigger: ".i-left", start: "top 80%" },
    },
  );
  document.querySelectorAll(".facts b").forEach((b) => {
    const n = +b.textContent,
      o = { v: 0 };
    gsap.to(o, {
      v: n,
      duration: 1.6,
      ease: "power2.out",
      onUpdate: () => {
        b.textContent = String(Math.round(o.v)).padStart(2, "0");
      },
      scrollTrigger: { trigger: ".facts", start: "top 92%", once: true },
    });
  });
  gsap.fromTo(
    ".g-num",
    { yPercent: 18 },
    {
      yPercent: -28,
      ease: "none",
      scrollTrigger: sc("#identitas", "top bottom", "bottom top"),
    },
  );
  $("#identitas").addEventListener("pointermove", (e) => {
    const r = e.currentTarget.getBoundingClientRect(),
      nx = (e.clientX - r.left) / r.width - 0.5;
    gsap.to(".f-candi", { x: nx * -18, duration: 0.8 });
    gsap.to(".dancer", { x: nx * 26, duration: 0.8 });
    gsap.to(".f-photo", { x: nx * 40, duration: 0.8 });
    gsap.to(".sun", { x: nx * -34, duration: 1 });
  });
  addEventListener("load", () => ScrollTrigger.refresh());
  gsap.to(".mq-r:not(.mq-b) span", {
    xPercent: -38,
    ease: "none",
    scrollTrigger: {
      trigger: ".mq",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
  gsap.fromTo(
    ".mq-b span",
    { xPercent: -38 },
    {
      xPercent: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".mq",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    },
  );
  if (matchMedia("(pointer:fine)").matches && innerWidth > 900) {
    const cu = document.createElement("div");
    cu.className = "cur";
    document.body.appendChild(cu);
    const qx = gsap.quickTo(cu, "x", { duration: 0.35, ease: "power3" }),
      qy = gsap.quickTo(cu, "y", { duration: 0.35, ease: "power3" });
    addEventListener("pointermove", (e) => {
      qx(e.clientX);
      qy(e.clientY);
      cu.classList.toggle(
        "big",
        !!e.target.closest("a,button,.mcard,.node,.th"),
      );
    });
    document.querySelectorAll(".b1,.b2,.fi,.more").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - r.left - r.width / 2) * 0.28,
          y: (e.clientY - r.top - r.height / 2) * 0.28,
          duration: 0.4,
        });
      });
      el.addEventListener("pointerleave", () =>
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,.5)" }),
      );
    });
  }
}

const topicCopy = [
  [
    "Tradisi lokal bertahan ketika orang masih punya ruang untuk mempelajari dan mempraktikkannya. Media sosial bisa memperkenalkan tradisi kepada lebih banyak orang, tetapi potongan video sering tidak menjelaskan makna atau aturan adatnya.",
    "Jika ingin merekam upacara adat, tanyakan dulu apa yang boleh direkam. Saat membagikannya, sebutkan asal tradisi dan jelaskan konteksnya berdasarkan keterangan dari komunitas setempat.",
  ],
  [
    "Identitas nasional adalah rasa memiliki sebagai bagian dari Indonesia. Bahasa Indonesia membantu kita berkomunikasi lintas daerah tanpa harus meninggalkan bahasa atau tradisi masing-masing.",
    "Di sekolah, gunakan bahasa Indonesia saat berdiskusi agar semua teman bisa ikut. Coba juga saling mengenalkan ungkapan dari bahasa daerah masing-masing dan menjelaskan artinya.",
  ],
  [
    "Menghidupkan nilai Pancasila berarti menjadikannya pedoman dalam keputusan sehari-hari. Musyawarah, misalnya, dimulai dengan mendengarkan alasan orang lain sebelum mengambil keputusan bersama.",
    "Saat membagi tugas kelompok, tanyakan waktu dan kemampuan setiap anggota. Sepakati pembagian yang adil, bukan sekadar mengikuti usulan orang yang paling vokal.",
  ],
  [
    "Etika data dimulai dari pertanyaan sederhana: data apa yang benar-benar diperlukan, dan siapa yang perlu melihatnya? Jelaskan tujuan pengumpulan sebelum meminta data pribadi.",
    "Untuk pendaftaran lomba, mintalah informasi yang diperlukan saja. Batasi akses daftar peserta untuk panitia dan jangan unggah nomor telepon peserta ke grup publik.",
  ],
  [
    "Pesan yang mendesak untuk segera diteruskan bukan berarti pesannya benar. Periksa sumber asli, tanggal, dan konteksnya, lalu bandingkan dengan sumber tepercaya lain.",
    "Jika ada pesan tentang perubahan jadwal sekolah, cek pengumuman resmi atau tanyakan langsung kepada pihak sekolah. Kalau belum terverifikasi, jangan teruskan.",
  ],
];
const D = $("#dlg"),
  dclose = () => D.classList.remove("on"),
  dopen = (i) => {
    const c = document.querySelectorAll(".mcard")[i],
      im = $("#dlg-img");
    $("#dlg-n").textContent = topics[i][0];
    $("#dlg-t").textContent = topics[i][1];
    $("#dlg-intro").textContent = topicCopy[i][0];
    $("#dlg-example").textContent = topicCopy[i][1];
    im.src = c.querySelector(".mc-img").src;
    im.style.objectFit = c.dataset.fit;
    im.style.padding = c.dataset.fit === "contain" ? "8%" : "0";
    $(".dlg-box").style.setProperty("--g", topics[i][2]);
    D.classList.add("on");
    $(".dlg-x").focus();
  };
document.querySelectorAll(".mcard").forEach((c, i) => {
  c.onclick = () => dopen(i);
  c.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      dopen(i);
    }
  };
});
$(".dlg-x").onclick = dclose;
D.onclick = (e) => {
  if (e.target === D) dclose();
};
$("#dlgGo").addEventListener("click", dclose);
addEventListener("keydown", (e) => e.key === "Escape" && dclose());
if (window.gsap && !rm) {
  gsap.fromTo(
    ".m-h .ln>span",
    { yPercent: 115 },
    {
      yPercent: 0,
      duration: 1.2,
      stagger: 0.14,
      ease: "power4.out",
      scrollTrigger: { trigger: ".m-head", start: "top 90%", once: true },
    },
  );
  gsap.fromTo(
    ".m-sub,.m-eye",
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.1,
      scrollTrigger: { trigger: ".m-head", start: "top 90%", once: true },
    },
  );
  const mm = gsap.matchMedia();
  mm.add("(min-width:901px)", () => {
    const sec = $("#materi"),
      tr = $("#cards"),
      cs = [...tr.children];
    sec.classList.add("hz");
    const cnt = document.createElement("div");
    cnt.className = "m-prog";
    cnt.innerHTML =
      '<b id="m-cur">01</b><span>/ 05</span><i><u id="m-fill"></u></i>';
    sec.appendChild(cnt);
    const dist = () => tr.scrollWidth - innerWidth;
    const upd = () => {
      const cx = innerWidth / 2;
      let best = 0,
        bd = 9;
      cs.forEach((c, i) => {
        const r = c.getBoundingClientRect(),
          d = (r.left + r.width / 2 - cx) / innerWidth,
          a = Math.abs(d);
        if (a < bd) {
          bd = a;
          best = i;
        }
        gsap.set(c, {
          rotationY: -d * 42,
          scale: 1.1 - Math.min(a, 0.75) * 0.38,
          z: -a * 140,
          opacity: 1 - Math.min(a, 0.9) * 0.5,
          transformPerspective: 1100,
        });
      });
      cs.forEach((c, i) => c.classList.toggle("act", i === best));
      sec.style.setProperty("--gc", cs[best].style.getPropertyValue("--c1"));
      $("#m-cur").textContent = "0" + (best + 1);
      $("#m-fill").style.transform = "scaleX(" + (best + 1) / cs.length + ")";
    };
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: sec,
        start: "top top",
        end: () => "+=" + dist() * 1.4,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        refreshPriority: 1,
      },
      onUpdate: upd,
    });
    tl.to(tr, { x: () => -dist(), duration: 1 }).fromTo(
      ".m-ghost",
      { xPercent: 0 },
      { xPercent: -25, duration: 1 },
      0,
    );
    upd();
    return () => {
      sec.classList.remove("hz");
      cnt.remove();
      gsap.set([tr, ...cs, ".m-ghost"], { clearProps: "all" });
    };
  });
  mm.add("(max-width:900px)", () => {
    gsap.fromTo(
      ".mcard",
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        scrollTrigger: { trigger: "#cards", start: "top 90%", once: true },
      },
    );
  });
  document.querySelectorAll(".mcard").forEach((c) => {
    const im = c.querySelector(".mc-img");
    c.onpointermove = (e) => {
      if (e.pointerType === "touch") return;
      const r = c.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--mx", x * 100 + "%");
      c.style.setProperty("--my", y * 100 + "%");
      gsap.to(im, {
        x: (0.5 - x) * 18,
        y: (0.5 - y) * 18,
        scale: 1.1,
        duration: 0.6,
      });
    };
    c.onpointerleave = () =>
      gsap.to(im, { x: 0, y: 0, scale: 1, duration: 0.7 });
  });
}
const SILA = [
  [
    "Ketuhanan Yang Maha Esa",
    "Bintang",
    "#E7C463",
    "Menanamkan sikap saling menghormati tradisi dan kepercayaan masyarakat Indonesia. Generasi muda perlu memahami bahwa keberagaman adat dan tradisi merupakan bagian dari kekayaan bangsa yang harus dihargai.",
  ],
  [
    "Kemanusiaan yang Adil dan Beradab",
    "Rantai",
    "#c9ccd4",
    "Menumbuhkan sikap menghargai perbedaan budaya serta tidak merendahkan adat dan kebiasaan daerah lain. Masyarakat juga perlu menghormati para pelaku seni dan budaya sebagai bagian dari upaya menjaga warisan bangsa.",
  ],
  [
    "Persatuan Indonesia",
    "Pohon Beringin",
    "#5fb07b",
    "Meningkatkan rasa cinta tanah air dengan mempelajari, mengenalkan, dan melestarikan budaya Indonesia. Contohnya, mempelajari tarian tradisional, menggunakan bahasa daerah, mengenakan pakaian adat pada kegiatan tertentu, serta memanfaatkan media digital untuk memperkenalkan budaya Indonesia.",
  ],
  [
    "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan",
    "Kepala Banteng",
    "#e0545d",
    "Melibatkan generasi muda dan masyarakat dalam kegiatan pelestarian budaya melalui diskusi, musyawarah, serta kegiatan komunitas. Dengan demikian, pelestarian budaya dapat dilakukan bersama dan tetap menghargai pendapat setiap orang.",
  ],
  [
    "Keadilan Sosial bagi Seluruh Rakyat Indonesia",
    "Padi dan Kapas",
    "#e8c25a",
    "Memberikan kesempatan yang sama kepada seluruh daerah untuk memperkenalkan dan mengembangkan kebudayaannya. Pemerataan akses teknologi dan dukungan terhadap seniman lokal juga diperlukan agar setiap budaya daerah memiliki kesempatan untuk dikenal masyarakat luas.",
  ],
];
const CULT = [
  [
    "Tari Bali",
    "Bali",
    "assets/identity-dancer-photo.webp",
    "cover",
    "linear-gradient(160deg,#3a0d12,#101827)",
  ],
  [
    "Rumah Gadang",
    "Sumatra Barat",
    "assets/mat-01-rumah-gadang.webp",
    "contain",
    "linear-gradient(160deg,#2f6a4f,#0b1913)",
  ],
  [
    "Candi Prambanan",
    "Jawa",
    "assets/identity-temple.webp",
    "bottom",
    "linear-gradient(#6f4a1c,#D4A83E 48%,#f6e1b0 88%)",
  ],
  [
    "Monumen Nasional",
    "Jakarta",
    "assets/mat-02-monas.webp",
    "cover",
    "linear-gradient(#2a6bc2,#07142b)",
  ],
];
const cultureDescriptions = {
  'Tari Bali': 'Tari Bali mencakup berbagai tarian yang ditampilkan dalam upacara adat, kegiatan keagamaan, dan pertunjukan seni.',
  'Rumah Gadang': 'Rumah Gadang adalah rumah adat Minangkabau yang dikenal dengan atap runcing menyerupai tanduk kerbau.',
  'Candi Prambanan': 'Prambanan adalah kompleks candi Hindu di perbatasan Yogyakarta dan Jawa Tengah.',
  'Monumen Nasional': 'Monas adalah tugu di Jakarta yang dibangun untuk mengenang perjuangan kemerdekaan Indonesia.'
};
const FACT = [
  [
    "Sumpah Pemuda diikrarkan pada tahun 1928.",
    1,
    "Fakta. Ikrar itu dibacakan pada Kongres Pemuda II, 28 Oktober 1928.",
  ],
  [
    "Pancasila terdiri atas tiga sila.",
    0,
    "Hoaks. Pancasila terdiri atas lima sila.",
  ],
  [
    'Pesan berantai: "SEBARKAN! Besok semua jaringan seluler dimatikan 24 jam. Teruskan ke 10 grup."',
    0,
    "Hoaks. Ciri khasnya: nada mendesak, tanpa sumber resmi, dan meminta disebarkan.",
  ],
  [
    "Proklamasi kemerdekaan Indonesia dibacakan pada 17 Agustus 1945.",
    1,
    "Fakta. Tanggal ini diperingati sebagai Hari Kemerdekaan.",
  ],
  [
    "Artikel tanpa nama penulis, tanpa tanggal, dan tanpa sumber pasti benar karena sudah dibagikan banyak orang.",
    0,
    "Hoaks. Banyaknya pembagian bukan bukti kebenaran; periksa penulis, tanggal, dan sumber.",
  ],
];
const ETH = [
  [
    "Aplikasi kampus meminta izin kontak dan lokasi, padahal fiturnya hanya absensi kelas. Apa yang kamu lakukan?",
    [
      [
        "Izinkan semua agar cepat",
        -20,
        5,
        "Semakin banyak izin, semakin banyak data terkumpul. Izin sebaiknya sebatas kebutuhan fitur.",
      ],
      [
        "Izinkan lokasi saja saat aplikasi dipakai",
        8,
        6,
        "Pilihan seimbang: fitur tetap jalan, data tidak berlebihan.",
      ],
      [
        "Tolak dan tanyakan alasannya ke pengembang",
        12,
        10,
        "Menanyakan tujuan pengumpulan data adalah hakmu sebagai pengguna.",
      ],
    ],
  ],
  [
    "Temanmu membagikan tangkapan layar chat grup yang memuat nomor dan alamat anggota lain.",
    [
      [
        "Ikut membagikannya",
        -18,
        -15,
        "Data pribadi orang lain tidak boleh disebar tanpa izin mereka.",
      ],
      [
        "Minta temanmu menghapusnya dan jelaskan alasannya",
        10,
        12,
        "Menegur dengan baik melindungi anggota yang datanya terekspos.",
      ],
      [
        "Abaikan saja",
        -5,
        -5,
        "Diam bisa membuat data tetap tersebar. Tindakan kecil tetap berarti.",
      ],
    ],
  ],
  [
    "Sebuah formulir undian meminta foto KTP lengkap. Hadiahnya menggiurkan.",
    [
      [
        "Kirim langsung",
        -22,
        -10,
        "Foto KTP rentan disalahgunakan. Jangan kirim ke pihak yang belum terverifikasi.",
      ],
      [
        "Periksa dulu penyelenggara dan keamanan situsnya",
        10,
        8,
        "Verifikasi sebelum membagikan data sensitif adalah kebiasaan yang baik.",
      ],
      [
        "Bagikan ke teman supaya ikut",
        -12,
        -12,
        "Menyebarkan jebakan data bisa merugikan orang di sekitarmu.",
      ],
    ],
  ],
];
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const tabs = $$(".tab"),
  panes = $$(".pane"),
  sel = (i) => {
    tabs.forEach((t, j) => {
      t.setAttribute("aria-selected", j === i);
      t.tabIndex = j === i ? 0 : -1;
    });
    panes.forEach((p, j) => (p.hidden = j !== i));
    if (window.gsap && !rm)
      gsap.fromTo(
        panes[i],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
      );
  };
tabs.forEach((t, i) => {
  t.onclick = () => sel(i);
  t.onkeydown = (e) => {
    const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      e.key
    ];
    if (k) {
      e.preventDefault();
      const n = (i + k + tabs.length) % tabs.length;
      sel(n);
      tabs[n].focus();
    }
  };
});
const orb = $("#orbit"),
  seen = new Set();
SILA.forEach((s, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5,
    b = document.createElement("button");
  b.className = "node";
  b.style.cssText = `left:${50 + 39 * Math.cos(a)}%;top:${50 + 39 * Math.sin(a)}%;--c:${s[2]}`;
  b.setAttribute("aria-label", "Sila " + (i + 1) + ": " + s[1]);
  b.textContent = i + 1;
  b.onclick = () => {
    $$(".node").forEach((n) => n.classList.remove("on"));
    b.classList.add("on");
    seen.add(i);
    $("#o-n").textContent = "Sila ke-" + (i + 1);
    $("#o-t").textContent = s[0];
    $("#o-s").textContent = "Lambang: " + s[1];
    $("#o-d").textContent = s[3];
    $("#o-p").textContent =
      "Dijelajahi " +
      seen.size +
      " dari 5 sila" +
      (seen.size === 5 ? ", selesai!" : "");
    $$(".dot").forEach((d, j) => d.classList.toggle("on", seen.has(j)));
  };
  orb.appendChild(b);
});
let cf = "Semua",
  ci = 0;
const cr = () => {
  const L = CULT.filter((c) => cf === "Semua" || c[1] === cf);
  ci = (ci + L.length) % L.length;
  const c = L[ci],
    im = $("#cx-img");
  $("#cx-sc").style.background = c[4];
  im.className = c[3];
  im.src = c[2];
  $("#cx-t").textContent = c[0];
  $("#cx-r").textContent = c[1];
  $("#cx-d").textContent = cultureDescriptions[c[0]] ?? '';
  $("#cx-th").innerHTML = L.map(
    (x, j) =>
      `<button class="th${j === ci ? " on" : ""}" data-j="${j}" aria-label="${x[0]}"><img src="${x[2]}" class="${x[3]}" alt=""></button>`,
  ).join("");
  $$(".th").forEach(
    (b) =>
      (b.onclick = () => {
        ci = +b.dataset.j;
        cr();
      }),
  );
  if (window.gsap && !rm)
    gsap.fromTo(
      im,
      { opacity: 0, scale: 1.08 },
      { opacity: 1, scale: 1, duration: 0.7 },
    );
};
$("#cx-ch").innerHTML = ["Semua", ...new Set(CULT.map((c) => c[1]))]
  .map((r) => `<button class="fc${r === "Semua" ? " on" : ""}">${r}</button>`)
  .join("");
$$(".fc").forEach(
  (b) =>
    (b.onclick = () => {
      cf = b.textContent;
      ci = 0;
      $$(".fc").forEach((x) => x.classList.toggle("on", x === b));
      cr();
    }),
);
$("#cx-p").onclick = () => {
  ci--;
  cr();
};
$("#cx-n").onclick = () => {
  ci++;
  cr();
};
cr();
let fi = 0,
  fs = 0;
const fr = () => {
  const b = $("#f-body"),
    n = FACT.length;
  if (fi >= n) {
    $("#f-bar").style.width = "100%";
    b.innerHTML = `<p class="res"><b>${fs}/${n}</b>${fs >= 4 ? "Mantap! Kamu jeli membedakan fakta dan hoaks." : "Coba lagi, dan perhatikan sumber serta pola pesan."}</p><button class="btn b1" id="f-re">Ulangi</button>`;
    $("#f-re").onclick = () => {
      fi = fs = 0;
      fr();
    };
    return;
  }
  $("#f-bar").style.width = (fi / n) * 100 + "%";
  b.innerHTML = `<p class="q-n">Soal ${fi + 1} / ${n}</p><p class="q-t">${FACT[fi][0]}</p><div class="q-a"><button class="btn b1" data-v="1">Fakta</button><button class="btn b2" data-v="0">Hoaks</button></div><div class="q-f" aria-live="polite"></div>`;
  $$(".q-a button", b).forEach(
    (x) =>
      (x.onclick = () => {
        const ok = (x.dataset.v === "1") === !!FACT[fi][1];
        if (ok) fs++;
        $$(".q-a button", b).forEach((y) => (y.disabled = true));
        $(".q-f", b).innerHTML =
          `<p class="${ok ? "ok" : "no"}"><b>${ok ? "Tepat!" : "Kurang tepat."}</b>${FACT[fi][2]}</p><button class="btn b2" id="q-nx">${fi + 1 < n ? "Lanjut" : "Lihat hasil"}</button>`;
        $("#q-nx").onclick = () => {
          fi++;
          fr();
        };
      }),
  );
};
fr();
let ei = 0,
  ep = 50,
  et = 50;
const er = () => {
  const b = $("#e-body"),
    mm = () => {
      $("#m-p").style.width = ep + "%";
      $("#m-t").style.width = et + "%";
    };
  mm();
  if (ei >= ETH.length) {
    const v = (ep + et) / 2;
    b.innerHTML = `<p class="res"><b>${Math.round(v)}</b>${v >= 70 ? "Keputusanmu menjaga data dengan bijak." : v >= 45 ? "Cukup baik, tapi masih ada keputusan yang bisa lebih hati-hati." : "Hati-hati: beberapa keputusanmu membuka data pribadi terlalu lebar."}</p><button class="btn b1" id="e-re">Ulangi</button>`;
    $("#e-re").onclick = () => {
      ei = 0;
      ep = et = 50;
      er();
    };
    return;
  }
  const [t, ch] = ETH[ei];
  b.innerHTML = `<p class="q-n">Skenario ${ei + 1} / ${ETH.length}</p><p class="q-t">${t}</p><div class="ch">${ch.map((c, j) => `<button class="btn b2" data-j="${j}">${c[0]}</button>`).join("")}</div><div class="q-f" aria-live="polite"></div>`;
  $$(".ch button", b).forEach(
    (x) =>
      (x.onclick = () => {
        const c = ch[+x.dataset.j];
        ep = Math.max(0, Math.min(100, ep + c[1]));
        et = Math.max(0, Math.min(100, et + c[2]));
        mm();
        $$(".ch button", b).forEach((y) => (y.disabled = true));
        $(".q-f", b).innerHTML =
          `<p class="ok">${c[3]}</p><button class="btn b2" id="e-nx">${ei + 1 < ETH.length ? "Lanjut" : "Lihat hasil"}</button>`;
        $("#e-nx").onclick = () => {
          ei++;
          er();
        };
      }),
  );
};
er();
$$(".console [data-go],.foot [data-go]").forEach(
  (a) =>
    (a.onclick = (e) => {
      e.preventDefault();
      go(a.getAttribute("href"));
    }),
);
if (window.gsap && !rm) {
  gsap.fromTo(
    ".lab-h .ln>span",
    { yPercent: 115 },
    {
      yPercent: 0,
      duration: 1.2,
      stagger: 0.14,
      ease: "power4.out",
      scrollTrigger: { trigger: ".lab-head", start: "top 82%" },
    },
  );
  gsap.fromTo(
    ".lab-head .eyebrow",
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      scrollTrigger: { trigger: ".lab-head", start: "top 85%" },
    },
  );
  gsap.fromTo(
    ".console",
    {
      rotationX: 18,
      scale: 0.9,
      y: 120,
      opacity: 0.15,
      transformPerspective: 1400,
      transformOrigin: "50% 0%",
    },
    {
      rotationX: 0,
      scale: 1,
      y: 0,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".console",
        start: "top 105%",
        end: "top 40%",
        scrub: true,
      },
    },
  );
  gsap.fromTo(
    ".ft",
    { clipPath: "inset(100% 0% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      stagger: 0.15,
      ease: "none",
      scrollTrigger: {
        trigger: ".fts",
        start: "top 98%",
        end: "top 30%",
        scrub: true,
      },
    },
  );
  gsap.fromTo(
    ".ft img",
    { scale: 1.5 },
    {
      scale: 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".fts",
        start: "top 98%",
        end: "top 20%",
        scrub: true,
      },
    },
  );
  W($(".fq blockquote"));
  gsap.fromTo(
    ".fq blockquote .w",
    { opacity: 0.12 },
    {
      opacity: 1,
      stagger: 0.1,
      ease: "none",
      scrollTrigger: {
        trigger: ".fq",
        start: "top 85%",
        end: "top 30%",
        scrub: true,
      },
    },
  );
  $("#wm").innerHTML = "Nusantara"
    .split("")
    .map((c) => "<i>" + c + "</i>")
    .join("");
  gsap.fromTo(
    "#wm i",
    { yPercent: 105 },
    {
      yPercent: 0,
      stagger: 0.07,
      ease: "none",
      scrollTrigger: {
        trigger: "#wm",
        start: "top 108%",
        end: "top 62%",
        scrub: true,
      },
    },
  );
  gsap.fromTo(
    ".fq > :not(blockquote)",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.12,
      scrollTrigger: { trigger: ".fq", start: "top 80%" },
    },
  );
}

if (window.gsap && !rm && innerWidth > 900) {
  const sec = $("#sila"),
    rig = $(".rig"),
    lab = $(".sl-labs");
  const TL = [
    [266, 304, 344, 413, "I", "Ketuhanan", "Bintang"],
    [305, 342, 408, 474, "II", "Kemanusiaan", "Rantai"],
    [305, 225, 408, 338, "III", "Persatuan", "Pohon Beringin"],
    [201, 225, 304, 338, "IV", "Kerakyatan", "Kepala Banteng"],
    [201, 342, 304, 470, "V", "Keadilan Sosial", "Padi dan Kapas"],
  ];
  const syms = TL.map((t) => {
      const d = document.createElement("div");
      d.className = "sl-sym";
      rig.appendChild(d);
      const l = document.createElement("div");
      l.className = "sl-lab";
      l.innerHTML =
        "<b>" + t[4] + "</b><span>" + t[5] + "</span><em>" + t[6] + "</em>";
      lab.appendChild(l);
      return d;
    }),
    labs = [...lab.children],
    SC = 1.5;
  let K = 1,
    GS = 500,
    SP = 220;
  const layout = () => {
    GS = Math.min(innerHeight * 0.62, innerWidth * 0.42);
    K = GS / 612;
    SP = Math.min(innerWidth * 0.17, GS * 0.66);
    sec.style.setProperty("--gs", GS + "px");
    let mh = 0;
    TL.forEach((t, i) => {
      const w = (t[2] - t[0]) * K,
        h = (t[3] - t[1]) * K,
        cx = ((t[0] + t[2]) / 2 - 306) * K,
        cy = ((t[1] + t[3]) / 2 - 329) * K,
        d = syms[i];
      mh = Math.max(mh, h * SC);
      Object.assign(d.style, {
        width: w + "px",
        height: h + "px",
        left: cx - w / 2 + "px",
        top: cy - h / 2 + "px",
        backgroundSize: GS + "px " + (GS * 658) / 612 + "px",
        backgroundPosition: -t[0] * K + "px " + -t[1] * K + "px",
      });
      d._b = [cx, cy];
    });
    labs.forEach((l, i) => {
      l.style.left = innerWidth / 2 + (i - 2) * SP + "px";
      l.style.top = innerHeight * 0.52 + GS * 0.38 + mh / 2 + 14 + "px";
    });
  };
  layout();
  ScrollTrigger.addEventListener("refreshInit", layout);
  const pent = (i) => {
      const a = ((-90 + 72 * i) * Math.PI) / 180,
        R = GS * 0.36;
      return [R * Math.cos(a), R * Math.sin(a) - GS * 0.02];
    },
    row = (i) => [(i - 2) * SP, GS * 0.38];
  gsap.set(rig, { scale: 0.72, rotationY: -28 });
  gsap.set(".wl", { rotationY: 80 });
  gsap.set(".wr", { rotationY: -80 });
  gsap.set(labs, { y: 14 });
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: sec,
      start: "top top",
      end: "+=650%",
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      refreshPriority: 2,
    },
  });
  const cap = (s, a, b) =>
    tl
      .fromTo(
        s,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        a,
      )
      .to(s, { opacity: 0, y: -26, duration: 0.6 }, b);
  tl.to(
    ".sl-veil",
    { clipPath: "circle(0% at 50% 50%)", duration: 1.5, ease: "power2.inOut" },
    0,
  )
    .to(rig, { scale: 1, duration: 3, ease: "power2.out" }, 0)
    .to(".wl", { rotationY: 0, duration: 2.2, ease: "power2.out" }, 1.2)
    .to(".wr", { rotationY: 0, duration: 2.2, ease: "power2.out" }, 1.2)
    .to(rig, { rotationY: 14, duration: 4.4 }, 0.8)
    .to(rig, { rotationX: -16, duration: 1.6, ease: "power1.inOut" }, 5.2)
    .to(".wl,.wr", { opacity: 0.3, duration: 1.4 }, 5.4)
    .to(".core", { opacity: 0.55, duration: 1.4 }, 5.6)
    .to(
      syms,
      {
        x: (i) => pent(i)[0] - syms[i]._b[0],
        y: (i) => pent(i)[1] - syms[i]._b[1],
        z: 300,
        rotation: (i) => (i - 2) * 5,
        duration: 1.8,
        stagger: 0.14,
        ease: "power2.inOut",
      },
      5.8,
    )
    .to(rig, { rotationY: -8, duration: 2.6 }, 6.6)
    .to(
      syms,
      {
        x: (i) => row(i)[0] - syms[i]._b[0],
        y: (i) => row(i)[1] - syms[i]._b[1],
        z: 0,
        scale: SC,
        rotation: 0,
        duration: 2,
        stagger: 0.1,
        ease: "power3.inOut",
      },
      8.6,
    )
    .to(
      rig,
      { rotationX: 0, rotationY: 0, duration: 2, ease: "power2.inOut" },
      8.6,
    )
    .to(".wl,.wr,.core", { opacity: 0.1, scale: 0.9, duration: 1.6 }, 8.8)
    .to(labs, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 10.4)
    .to(
      ".sl-veil",
      { clipPath: "circle(150% at 50% 50%)", duration: 1.4, ease: "power2.in" },
      11.6,
    );
  cap(".sl-c1", 0.7, 2.9);
  cap(".sl-c2", 3.2, 5.4);
  cap(".sl-c3", 5.6, 8.3);
  tl.fromTo(
    ".sl-c4",
    { opacity: 0, y: 26 },
    { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
    8.8,
  ).to(".sl-c4", { opacity: 0, duration: 0.6 }, 11.2);
}
// gold dust
const cv = $("#dust"),
  cx = cv.getContext("2d");
let P = [];
const sz = () => {
  cv.width = innerWidth;
  cv.height = innerHeight;
  P = Array.from({ length: 70 }, () => ({
    x: Math.random() * cv.width,
    y: Math.random() * cv.height,
    r: Math.random() * 2 + 0.4,
    v: Math.random() * 0.4 + 0.1,
  }));
};
sz();
addEventListener("resize", sz);
(function f() {
  cx.clearRect(0, 0, cv.width, cv.height);
  for (const p of P) {
    p.y -= p.v;
    p.x += Math.sin(p.y / 60) * 0.2;
    if (p.y < -4) {
      p.y = cv.height + 4;
      p.x = Math.random() * cv.width;
    }
    cx.fillStyle = `rgba(232,196,100,${0.25 + p.r / 4})`;
    cx.beginPath();
    cx.arc(p.x, p.y, p.r, 0, 7);
    cx.fill();
  }
  if (!rm) requestAnimationFrame(f);
})();
