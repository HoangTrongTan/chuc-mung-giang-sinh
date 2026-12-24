/**
 * ============================================================================
 *  THIỆP GIÁNG SINH 3D TƯƠNG TÁC — MAIN ENGINE
 *  Đọc toàn bộ dữ liệu ảnh, nhạc, lời chúc từ file config.js (không hardcode!)
 * ============================================================================
 */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Trạng thái tương tác toàn cục
  const state = {
    is3DEnabled: VISUAL_SETTINGS?.enable3DByDefault ?? true,
    snowDensity: VISUAL_SETTINGS?.initialSnowDensity ?? "medium",
    lightsMode: 0, // 0: warm, 1: chase, 2: festive
    isMusicPlaying: false,
    userPausedMusic: false,
    globalLoves: 0,
    envelopeOpen: false,
    stampIdx: 0,
    hugCount: 0,
    warmthStep: 0,
    lanternLit: false,
    fireflyInterval: null,
    scratchInited: false,
    scratchCelebrated: false,
    photoIdx: 0,
    photoLoves: 99,
    selectedSticker: "❤️",
    santaQuoteIdx: 0,
    wishIdx: 0,
    giftIdx: 0,
    isSpinningGift: false,
    candleLit: true,
    scrollY: 0,
    lastScrollY: 0,
    scrollVelocity: 0
  };

  // ==========================================================================
  // 1. TIỆN ÍCH HIỆU ỨNG: TOAST, EMOJI BAY & CONFETTI
  // ==========================================================================
  function showToast(message) {
    const stack = $("#toast-stack");
    if (!stack) return;
    const item = document.createElement("div");
    item.className = "toast-item";
    item.textContent = message;
    stack.appendChild(item);

    // Giữ tối đa 2 toast cùng lúc cho gọn mắt
    while (stack.children.length > 2) {
      stack.firstElementChild.remove();
    }

    setTimeout(() => {
      item.classList.add("is-leaving");
      setTimeout(() => item.remove(), 260);
    }, 2900);
  }

  function spawnFloatingEmojis(originElOrPoint, emojis = ["❤️", "✨"], count = 8) {
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    if (originElOrPoint instanceof Element) {
      const rect = originElOrPoint.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    } else if (originElOrPoint && typeof originElOrPoint.x === "number") {
      x = originElOrPoint.x;
      y = originElOrPoint.y;
    }

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "floating-emoji-burst";
      span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const tx = (Math.random() - 0.5) * 150;
      const ty = -65 - Math.random() * 120;
      const rot = (Math.random() - 0.5) * 52;
      const sz = 16 + Math.random() * 14;
      const dur = 1.0 + Math.random() * 0.7;

      span.style.left = `${x + (Math.random() - 0.5) * 24}px`;
      span.style.top = `${y + (Math.random() - 0.5) * 16}px`;
      span.style.setProperty("--tx", `${tx}px`);
      span.style.setProperty("--ty", `${ty}px`);
      span.style.setProperty("--rot", `${rot}deg`);
      span.style.setProperty("--sz", `${sz}px`);
      span.style.setProperty("--dur", `${dur}s`);

      document.body.appendChild(span);
      setTimeout(() => span.remove(), dur * 1000 + 80);
    }
  }

  function fireFestiveConfetti(origin = { x: 0.5, y: 0.55 }, spread = 78, particleCount = 60) {
    if (typeof window.confetti !== "function") return;
    window.confetti({
      particleCount,
      spread,
      origin,
      colors: ["#c53123", "#d6a043", "#f5d88f", "#155c4c", "#91eae0", "#ffffff"],
      scalar: 0.95,
      ticks: 190
    });
  }

  function bounceElement(el) {
    if (!el) return;
    el.classList.remove("jelly-bounce");
    void el.offsetWidth;
    el.classList.add("jelly-bounce");
  }

  // ==========================================================================
  // 2. HỆ THỐNG ÂM THANH: NHẠC TỪ CONST MUSIC_URL + HỘP NHẠC NOEL TÍCH HỢP
  // ==========================================================================
  const AudioEngine = (() => {
    let ctx = null;
    let musicBoxTimer = null;
    let noteStep = 0;

    // Giai điệu hộp nhạc "We Wish You a Merry Christmas" & "Jingle Bells" (Hz)
    const MELODY = [
      [392, 0.35], [523.25, 0.35], [523.25, 0.2], [587.33, 0.2], [523.25, 0.2], [493.88, 0.2],
      [440, 0.35], [440, 0.35], [440, 0.35], [587.33, 0.35], [587.33, 0.2], [659.25, 0.2],
      [587.33, 0.2], [523.25, 0.2], [493.88, 0.35], [392, 0.35], [392, 0.35],
      [659.25, 0.35], [659.25, 0.2], [698.46, 0.2], [659.25, 0.2], [587.33, 0.2],
      [523.25, 0.35], [440, 0.35], [392, 0.2], [392, 0.2], [440, 0.35], [587.33, 0.35],
      [493.88, 0.35], [523.25, 0.72], [0, 0.35],
      // Jingle Bells chorus
      [659.25, 0.25], [659.25, 0.25], [659.25, 0.5],
      [659.25, 0.25], [659.25, 0.25], [659.25, 0.5],
      [659.25, 0.25], [783.99, 0.25], [523.25, 0.35], [587.33, 0.18], [659.25, 0.75],
      [698.46, 0.25], [698.46, 0.25], [698.46, 0.35], [698.46, 0.18],
      [698.46, 0.25], [659.25, 0.25], [659.25, 0.25], [659.25, 0.18],
      [659.25, 0.25], [587.33, 0.25], [587.33, 0.25], [659.25, 0.25], [587.33, 0.48], [783.99, 0.55], [0, 0.45]
    ];

    function ensureContext() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, duration = 0.28, type = "sine", volume = 0.08, delay = 0) {
      if (!VISUAL_SETTINGS?.enableSoundEffects) return;
      const ac = ensureContext();
      if (!ac || freq <= 0) return;

      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    }

    function playSfx(kind) {
      if (!VISUAL_SETTINGS?.enableSoundEffects) return;
      switch (kind) {
        case "wax":
          // Hợp âm mở thư thần tiên
          [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
            playTone(f, 0.65, "triangle", 0.065, idx * 0.065);
          });
          break;
        case "bell":
          // Tiếng chuông tuần lộc trong trẻo
          [1174.66, 1567.98, 1318.51, 1760, 1567.98].forEach((f, idx) => {
            playTone(f, 0.42, "sine", 0.06, idx * 0.075);
          });
          break;
        case "pop":
          playTone(620, 0.14, "sine", 0.06, 0);
          playTone(880, 0.16, "triangle", 0.05, 0.05);
          break;
        case "sparkle":
          [880, 1174.66, 1396.91, 1760].forEach((f, idx) => {
            playTone(f, 0.35, "sine", 0.045, idx * 0.05);
          });
          break;
        case "tick":
          playTone(760, 0.06, "triangle", 0.04, 0);
          break;
        case "bulb":
          playTone(520 + Math.random() * 680, 0.25, "sine", 0.05, 0);
          break;
        case "whoosh":
          playTone(340, 0.28, "sine", 0.045, 0);
          playTone(540, 0.32, "triangle", 0.045, 0.08);
          break;
        default:
          playTone(660, 0.2, "sine", 0.05, 0);
      }
    }

    function scheduleMusicBox() {
      if (!state.isMusicPlaying) return;
      const [freq, dur] = MELODY[noteStep % MELODY.length];
      noteStep++;

      if (freq > 0) {
        const ac = ensureContext();
        if (ac) {
          const now = ac.currentTime;
          const osc = ac.createOscillator();
          const overtone = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = "sine";
          overtone.type = "triangle";
          osc.frequency.setValueAtTime(freq, now);
          overtone.frequency.setValueAtTime(freq * 2, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.055, now + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.45);

          const overGain = ac.createGain();
          overGain.gain.setValueAtTime(0.22, now);

          osc.connect(gain);
          overtone.connect(overGain);
          overGain.connect(gain);
          gain.connect(ac.destination);

          osc.start(now);
          overtone.start(now);
          osc.stop(now + dur * 1.5);
          overtone.stop(now + dur * 1.5);
        }
      }
      musicBoxTimer = setTimeout(scheduleMusicBox, dur * 1000);
    }

    function startMusic() {
      const audioEl = $("#bg-audio");
      const customUrl = typeof MUSIC_URL === "string" ? MUSIC_URL.trim() : "";
      state.isMusicPlaying = true;
      updateMusicUI(true);

      if (customUrl && audioEl) {
        if (audioEl.getAttribute("src") !== customUrl) {
          audioEl.src = customUrl;
        }
        audioEl.volume = 0.72;
        audioEl.play()
          .then(() => {
            showToast(`🎵 Đang phát: ${MUSIC_TITLE || "Nhạc Giáng Sinh"}`);
          })
          .catch(() => {
            showToast("🎵 Không tải được link nhạc — đang phát hộp nhạc Noel êm dịu!");
            scheduleMusicBox();
          });
      } else {
        ensureContext();
        scheduleMusicBox();
        showToast(`🎵 Đang phát hộp nhạc: ${MUSIC_TITLE || "Giáng Sinh An Lành"} ✨`);
      }
    }

    function stopMusic() {
      state.isMusicPlaying = false;
      updateMusicUI(false);
      const audioEl = $("#bg-audio");
      if (audioEl) {
        audioEl.pause();
      }
      if (musicBoxTimer) {
        clearTimeout(musicBoxTimer);
        musicBoxTimer = null;
      }
      showToast("🔇 Đã tạm dừng nhạc Noel");
    }

    function toggleMusic() {
      if (state.isMusicPlaying) {
        state.userPausedMusic = true;
        stopMusic();
      } else {
        state.userPausedMusic = false;
        startMusic();
      }
    }

    function updateMusicUI(playing) {
      const btn = $("#music-toggle-btn");
      const label = $("#music-label");
      if (!btn || !label) return;
      btn.classList.toggle("is-playing", playing);
      label.textContent = playing ? "Đang phát nhạc" : "Bật nhạc Noel";
    }

    return { playSfx, toggleMusic, startMusic, stopMusic };
  })();

  // ==========================================================================
  // 3. ĐỔ DỮ LIỆU TỪ CONFIG.JS VÀO GIAO DIỆN (ZERO HARDCODE)
  // ==========================================================================
  function hydrateFromConfig() {
    const safeText = (sel, val) => {
      const el = $(sel);
      if (el && val !== undefined && val !== null) el.textContent = val;
    };

    const photos = Array.isArray(GIRLFRIEND_PHOTOS) && GIRLFRIEND_PHOTOS.length > 0
      ? GIRLFRIEND_PHOTOS
      : [{ src: "./assets/em-yeu.jpg", caption: "Khoảnh khắc đáng nhớ ✨", date: "Noel 2026", note: "" }];

    const primaryPhoto = photos[0];

    // Top bar & Footer
    safeText("#top-badge-label", TOP_BADGE_TEXT);
    safeText("#footer-signature", FOOTER_SIGNATURE);

    // Card 01: Bức thư toàn khung
    safeText("#env-holiday-mini", HOLIDAY_TAG);
    safeText("#env-to-title", LETTER_CONTENT.envelopeTo);
    safeText("#env-to-subtitle", LETTER_CONTENT.envelopeSubtitle);
    safeText("#env-stamp-date", LETTER_CONTENT.stampLocation?.split("•")[1]?.trim() || "24.12");
    safeText("#seal-hint-text", LETTER_CONTENT.sealHint);

    safeText("#letter-holiday-tag", HOLIDAY_TAG);
    safeText("#letter-greeting", LETTER_CONTENT.greeting);
    safeText("#letter-closing", LETTER_CONTENT.closing);
    safeText("#letter-sender", `${SENDER_NAME} ✨`);
    safeText("#letter-ps-inline", LETTER_CONTENT.psSecret);
    safeText("#ps-popover-text", LETTER_CONTENT.psSecret);

    const paraContainer = $("#letter-paragraphs");
    if (paraContainer && Array.isArray(LETTER_CONTENT.paragraphs)) {
      paraContainer.innerHTML = "";
      LETTER_CONTENT.paragraphs.forEach((line) => {
        const p = document.createElement("p");
        p.textContent = line;
        paraContainer.appendChild(p);
      });
    }

    // Ảnh kỷ niệm kẹp ghim trên lá thư & modal hộp quà
    const letterPhoto = $("#letter-photo-img");
    if (letterPhoto) {
      letterPhoto.src = primaryPhoto.src;
      letterPhoto.onerror = () => { letterPhoto.src = "./assets/em-yeu-1.svg"; };
    }
    const modalGirlImg = $("#modal-girlfriend-img");
    if (modalGirlImg) {
      modalGirlImg.src = primaryPhoto.src;
      modalGirlImg.onerror = () => { modalGirlImg.src = "./assets/em-yeu-1.svg"; };
    }
    safeText("#modal-receiver", RECEIVER_NAME);
    safeText("#modal-sender", `${SENDER_NAME} ✨`);

    // Card 02: Người tuyết
    safeText("#snowman-badge", SNOWMAN_CONFIG.badge);
    safeText("#snowman-title", SNOWMAN_CONFIG.title);
    safeText("#snowman-subtitle", SNOWMAN_CONFIG.subtitle);
    safeText("#snowman-desc", SNOWMAN_CONFIG.description);
    safeText("#scratch-title", SNOWMAN_CONFIG.scratchSecretTitle);
    safeText("#scratch-secret-text", SNOWMAN_CONFIG.scratchSecretMessage);
    safeText("#scratch-sign", `— Từ ${SENDER_NAME} gửi ${RECEIVER_NAME} —`);
    const snowmanImg = $("#snowman-img");
    if (snowmanImg) snowmanImg.src = CARD_ARTWORKS.snowman;

    // Card 03: Góc ảnh Polaroid của em
    safeText("#gallery-badge", GALLERY_CONFIG.badge);
    safeText("#gallery-title", GALLERY_CONFIG.title);
    safeText("#gallery-subtitle", GALLERY_CONFIG.subtitle);
    renderGalleryPhoto(0, false);

    // Card 04: Ông già Noel & Tuần lộc
    safeText("#santa-badge", SANTA_CONFIG.badge);
    safeText("#santa-title", SANTA_CONFIG.title);
    safeText("#santa-subtitle", SANTA_CONFIG.subtitle);
    const santaImg = $("#santa-img");
    if (santaImg) santaImg.src = CARD_ARTWORKS.santaReindeer;
    renderWish(0, false);

    // Card 05: Hộp quà cuối
    safeText("#gift-badge", GIFT_CONFIG.badge);
    safeText("#gift-title", GIFT_CONFIG.title);
    safeText("#gift-subtitle", GIFT_CONFIG.subtitle);
    safeText("#gift-desc", GIFT_CONFIG.description);
    const giftImg = $("#gift-img");
    if (giftImg) giftImg.src = CARD_ARTWORKS.giftBox;
    renderGiftPreview(0);

    // Link nhạc từ const MUSIC_URL
    const audioEl = $("#bg-audio");
    if (audioEl && typeof MUSIC_URL === "string" && MUSIC_URL.trim()) {
      audioEl.src = MUSIC_URL.trim();
    }
  }

  // ==========================================================================
  // 4. DÂY ĐÈN GIÁNG SINH TƯƠNG TÁC TRÊN CÙNG
  // ==========================================================================
  function initFairyLights() {
    const container = $("#fairy-bulbs");
    if (!container) return;

    const palette = [
      { c: "#ffe082", g: "rgba(255, 212, 102, 0.92)" },
      { c: "#ff7e6e", g: "rgba(255, 104, 86, 0.85)" },
      { c: "#91eae0", g: "rgba(116, 224, 210, 0.85)" },
      { c: "#ffd166", g: "rgba(255, 198, 72, 0.9)" },
      { c: "#ff9bb3", g: "rgba(255, 134, 164, 0.85)" }
    ];

    const bulbCount = window.innerWidth < 520 ? 10 : 16;
    container.innerHTML = "";

    for (let i = 0; i < bulbCount; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fairy-bulb";
      btn.setAttribute("aria-label", "Bóng đèn Giáng Sinh");

      const color = palette[i % palette.length];
      // Tạo đường võng gọn phía trên thanh top-bar
      const wave = Math.sin((i / (bulbCount - 1)) * Math.PI * 3);
      const drop = Math.round(7 + Math.abs(wave) * 11);

      btn.style.setProperty("--bulb-color", color.c);
      btn.style.setProperty("--bulb-glow", color.g);
      btn.style.setProperty("--drop", `${drop}px`);
      btn.style.setProperty("--twinkle-dur", `${2.1 + (i % 4) * 0.55}s`);
      btn.style.setProperty("--twinkle-delay", `${(i % 5) * 0.35}s`);
      btn.style.setProperty("--chase-delay", `${i * 0.09}s`);

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        AudioEngine.playSfx("bulb");
        spawnFloatingEmojis(btn, ["✨", "⭐", "❄️"], 4);
      });

      container.appendChild(btn);
    }

    const modeBtn = $("#lights-mode-btn");
    const lightsBar = $("#fairy-lights");
    const modeNames = ["Đèn lấp lánh ấm áp ✨", "Đèn chạy đuổi lung linh 💡", "Đèn nhấp nháy lễ hội 🎄"];
    modeBtn?.addEventListener("click", () => {
      state.lightsMode = (state.lightsMode + 1) % 3;
      lightsBar.classList.remove("mode-chase", "mode-festive");
      if (state.lightsMode === 1) lightsBar.classList.add("mode-chase");
      if (state.lightsMode === 2) lightsBar.classList.add("mode-festive");
      AudioEngine.playSfx("sparkle");
      showToast(modeNames[state.lightsMode]);
    });
  }

  // ==========================================================================
  // 5. HỆ THỐNG TUYẾT RƠI 3D ĐA TẦNG + TƯƠNG TÁC CHUỘT/CHẠM (#snow-canvas)
  // ==========================================================================
  const SnowEngine = (() => {
    const canvas = $("#snow-canvas");
    const ctx = canvas?.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];
    let sparkles = [];
    let pointer = { x: -999, y: -999, active: false };
    let tick = 0;

    const DENSITY_MAP = {
      soft: { count: 65, speed: 0.85, label: "Tuyết nhẹ" },
      medium: { count: 125, speed: 1.15, label: "Tuyết vừa" },
      blizzard: { count: 210, speed: 1.55, label: "Tuyết dày" }
    };

    function resize() {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createFlake(randomY = false) {
      const layer = Math.random(); // 0..1 depth (0 far, 1 near)
      const isCrystal = layer > 0.55 && Math.random() > 0.45;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -14 - Math.random() * 60,
        r: 1.4 + layer * 4.4,
        depth: 0.4 + layer * 1.1,
        vy: (0.45 + layer * 1.45),
        vx: (Math.random() - 0.5) * 0.45,
        swayAmp: 0.35 + layer * 0.85,
        swayFreq: 0.008 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.35 + layer * 0.55,
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        isCrystal
      };
    }

    function setDensity(mode) {
      state.snowDensity = mode;
      const cfg = DENSITY_MAP[mode] || DENSITY_MAP.medium;
      const target = window.innerWidth < 540 ? Math.round(cfg.count * 0.72) : cfg.count;
      while (flakes.length < target) flakes.push(createFlake(true));
      if (flakes.length > target) flakes.length = target;
      const lbl = $("#snow-mode-label");
      if (lbl) lbl.textContent = cfg.label;
    }

    function drawCrystal(x, y, r, rot, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.lineWidth = Math.max(0.8, r * 0.18);
      ctx.lineCap = "round";
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r * 1.45);
        ctx.moveTo(0, -r * 0.85);
        ctx.lineTo(-r * 0.35, -r * 1.15);
        ctx.moveTo(0, -r * 0.85);
        ctx.lineTo(r * 0.35, -r * 1.15);
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }
      ctx.restore();
    }

    function burstFrost(x, y) {
      for (let i = 0; i < 12; i++) {
        const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
        const spd = 1.4 + Math.random() * 2.6;
        sparkles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          size: 2 + Math.random() * 2.5,
          gold: Math.random() > 0.55
        });
      }
    }

    function loop() {
      if (!ctx) return;
      tick++;
      ctx.clearRect(0, 0, width, height);

      const speedMult = (DENSITY_MAP[state.snowDensity] || DENSITY_MAP.medium).speed;
      const wind = Math.sin(tick * 0.004) * 0.55;
      const scrollParallax = Math.max(-6, Math.min(6, state.scrollVelocity * 0.12));

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += (f.vy * speedMult) - scrollParallax * f.depth * 0.35;
        f.x += f.vx + wind * f.depth + Math.sin(tick * f.swayFreq + f.phase) * f.swayAmp;
        f.rot += f.rotSpeed;

        // Tương tác đẩy tuyết xoáy nhẹ quanh con trỏ chuột/ngón tay
        if (pointer.active) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 95 && dist > 1) {
            const force = (1 - dist / 95) * 1.65;
            f.x += (dx / dist) * force;
            f.y += (dy / dist) * force * 0.5;
          }
        }

        if (f.y > height + 18) {
          f.y = -14;
          f.x = Math.random() * width;
        } else if (f.y < -30) {
          f.y = height + 10;
        }
        if (f.x > width + 18) f.x = -14;
        if (f.x < -18) f.x = width + 14;

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.r, f.rot, f.opacity);
        } else {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.5);
          grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
          grad.addColorStop(0.55, `rgba(255, 250, 242, ${f.opacity * 0.65})`);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Vẽ hạt băng tuyết nở ra khi chạm nền
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.life -= 0.028;
        if (s.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = s.gold
          ? `rgba(245, 206, 118, ${s.life})`
          : `rgba(255, 255, 255, ${s.life})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(loop);
    }

    function init() {
      resize();
      setDensity(state.snowDensity);
      window.addEventListener("resize", resize);

      window.addEventListener("pointermove", (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }, { passive: true });

      window.addEventListener("pointerleave", () => {
        pointer.active = false;
      });

      document.addEventListener("click", (e) => {
        if (!e.target.closest("button, [role='button'], .modal-card, .polaroid-photo-wrap, canvas")) {
          burstFrost(e.clientX, e.clientY);
        }
      });

      const snowBtn = $("#snow-mode-btn");
      const order = ["soft", "medium", "blizzard"];
      snowBtn?.addEventListener("click", () => {
        const next = order[(order.indexOf(state.snowDensity) + 1) % order.length];
        setDensity(next);
        AudioEngine.playSfx("sparkle");
        showToast(`❄️ Chế độ tuyết rơi: ${DENSITY_MAP[next].label}`);
      });

      requestAnimationFrame(loop);
    }

    return { init, burstFrost };
  })();

  // ==========================================================================
  // 6. CANVAS PHÁO HOA & SAO BĂNG (#fx-canvas)
  // ==========================================================================
  const FxEngine = (() => {
    const canvas = $("#fx-canvas");
    const ctx = canvas?.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let shootingStars = [];

    const COLORS = ["#f7d683", "#e24a3b", "#91eae0", "#ffffff", "#ffae52", "#ff95b6"];

    function resize() {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function launchFirework(x = width * (0.2 + Math.random() * 0.6), y = height * (0.16 + Math.random() * 0.34)) {
      const mainColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      const count = 42;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 2.0 + Math.random() * 5.2;
        particles.push({
          x, y,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          color: Math.random() > 0.35 ? mainColor : "#fff8dd",
          life: 1,
          decay: 0.013 + Math.random() * 0.014,
          size: 2.2 + Math.random() * 2.4
        });
      }
    }

    function launchFireworksShow() {
      AudioEngine.playSfx("sparkle");
      [0, 260, 560, 880, 1220].forEach((ms) => {
        setTimeout(() => {
          launchFirework();
          if (ms === 560) fireFestiveConfetti({ x: 0.5, y: 0.35 }, 110, 75);
        }, ms);
      });
    }

    function launchShootingStar() {
      AudioEngine.playSfx("whoosh");
      shootingStars.push({
        x: width * 0.85,
        y: height * (0.08 + Math.random() * 0.2),
        vx: -14 - Math.random() * 5,
        vy: 5.5 + Math.random() * 3,
        life: 1,
        len: 120
      });
    }

    function loop() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.065; // Trọng lực mượt
        p.vx *= 0.985;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life -= 0.022;
        if (st.life <= 0 || st.x < -150) {
          shootingStars.splice(i, 1);
          continue;
        }
        const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 7, st.y - st.vy * 7);
        grad.addColorStop(0, `rgba(255, 250, 224, ${st.life})`);
        grad.addColorStop(0.4, `rgba(247, 210, 118, ${st.life * 0.7})`);
        grad.addColorStop(1, "rgba(247, 210, 118, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 3.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * 7, st.y - st.vy * 7);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${st.life})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(loop);
    }

    function init() {
      resize();
      window.addEventListener("resize", resize);
      requestAnimationFrame(loop);
    }

    return { init, launchFirework, launchFireworksShow, launchShootingStar };
  })();

  // ==========================================================================
  // 7. SCROLL ANIMATION 3D, PARALLAX LƯỚT ẨN/HIỆN & TILT 3D VIEW
  // ==========================================================================
  function initScrollAnd3D() {
    const sections = $$(".story-section");
    const dots = $$("#side-dots .dot");
    const progressFill = $("#scroll-progress-fill");
    const parallaxEls = $$("[data-parallax]");
    const toggle3DBtn = $("#toggle-3d-btn");

    // Trạng thái 3D ban đầu
    document.body.classList.toggle("mode-3d", state.is3DEnabled);
    toggle3DBtn?.classList.toggle("active", state.is3DEnabled);

    toggle3DBtn?.addEventListener("click", () => {
      state.is3DEnabled = !state.is3DEnabled;
      document.body.classList.toggle("mode-3d", state.is3DEnabled);
      toggle3DBtn.classList.toggle("active", state.is3DEnabled);
      AudioEngine.playSfx("pop");
      showToast(state.is3DEnabled ? "🧊 Đã bật góc nhìn 3D nổi mượt mà!" : "📄 Đã chuyển sang góc nhìn phẳng nhẹ nhàng");
    });

    // Click chấm tròn bên phải để cuộn mượt tới thẻ
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const target = document.getElementById(dot.dataset.target);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          AudioEngine.playSfx("tick");
        }
      });
    });

    // Theo dõi section đang hiển thị để sáng dot tương ứng
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index || 0);
            dots.forEach((d, i) => d.classList.toggle("active", i === idx));
          }
        });
      },
      { threshold: 0.45 }
    );
    sections.forEach((sec) => observer.observe(sec));

    // GSAP ScrollTrigger 3D cho từng thẻ khi lướt lên/xuống (ẩn hiện & nghiêng 3D)
    if (window.gsap && window.ScrollTrigger) {
      document.body.classList.add("has-gsap");
      window.gsap.registerPlugin(window.ScrollTrigger);

      sections.forEach((sec, idx) => {
        const cardWrap = sec.querySelector(".card-3d-wrap");
        if (!cardWrap) return;

        // Thẻ đầu hiện ngay với hiệu ứng hạ cánh 3D mượt mà
        if (idx === 0) {
          window.gsap.fromTo(
            cardWrap,
            { opacity: 0, y: 42, scale: 0.92, rotateX: 12 },
            { opacity: 1, y: 0, scale: 1, rotateX: 0, duration: 1.05, ease: "power3.out" }
          );
          return;
        }

        // Các thẻ 02..05 nghiêng 3D sinh động khi lướt vào/ra khỏi khung hình
        const tiltDir = idx % 2 === 1 ? -4.5 : 4.5;
        window.gsap.fromTo(
          cardWrap,
          {
            opacity: 0.2,
            y: 78,
            scale: 0.89,
            rotateX: 16,
            rotateZ: tiltDir
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateZ: tiltDir * 0.25,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sec,
              start: "top 92%",
              end: "top 30%",
              scrub: 0.85
            }
          }
        );
      });
    }

    // Parallax trang trí lơ lửng + thanh tiến trình cuộn tuần lộc
    function onScrollFrame() {
      const sy = window.scrollY || window.pageYOffset;
      state.scrollVelocity = (sy - state.lastScrollY) * 0.55 + state.scrollVelocity * 0.45;
      state.lastScrollY = sy;
      state.scrollY = sy;

      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (sy / docHeight) * 100));
      if (progressFill) progressFill.style.width = `${pct}%`;

      parallaxEls.forEach((el) => {
        const factor = parseFloat(el.dataset.parallax || "0.2");
        const rotFactor = parseFloat(el.dataset.rotate || "0");
        const dy = -(sy * factor * 0.35);
        const rot = (pct / 100) * rotFactor;
        el.style.transform = `translate3d(0, ${dy}px, 0) rotate(${rot}deg)`;
      });
    }

    window.addEventListener("scroll", onScrollFrame, { passive: true });
    onScrollFrame();

    // Tương tác nghiêng 3D theo con trỏ chuột (Desktop) trên từng thẻ
    $$("[data-tilt-card]").forEach((wrap) => {
      wrap.addEventListener("pointermove", (e) => {
        if (!state.is3DEnabled || e.pointerType === "touch") return;
        // Khi đang cào tuyết hoặc phong bì đang mở chữ thì giảm nhẹ góc nghiêng để dễ đọc
        if (e.target.closest("#scratch-canvas, .letter-paper-inner")) {
          wrap.style.setProperty("--rx", "0deg");
          wrap.style.setProperty("--ry", "0deg");
          return;
        }
        const rect = wrap.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rx = (-py * 11).toFixed(2);
        const ry = (px * 12).toFixed(2);
        wrap.style.setProperty("--rx", `${rx}deg`);
        wrap.style.setProperty("--ry", `${ry}deg`);
      });

      wrap.addEventListener("pointerleave", () => {
        wrap.style.setProperty("--rx", "0deg");
        wrap.style.setProperty("--ry", "0deg");
      });
    });
  }

  // ==========================================================================
  // 8. THANH TOP BAR — THẢ TIM TOÀN TRANG & NHẠC NOEL
  // ==========================================================================
  function initTopBarActions() {
    const loveBtn = $("#love-pill-btn");
    const loveCount = $("#global-love-count");
    const musicBtn = $("#music-toggle-btn");

    loveBtn?.addEventListener("click", () => {
      state.globalLoves++;
      if (loveCount) {
        loveCount.hidden = false;
        loveCount.textContent = state.globalLoves;
      }
      AudioEngine.playSfx("pop");
      spawnFloatingEmojis(loveBtn, ["✨", "🎄", "❄️", "🌟"], 10);
      if (state.globalLoves % 5 === 0) {
        fireFestiveConfetti({ x: 0.25, y: 0.12 }, 65, 35);
        showToast(`🎄 Đã gửi ${state.globalLoves} lời chúc Giáng Sinh vui vẻ tới ${RECEIVER_NAME}!`);
      }
    });

    musicBtn?.addEventListener("click", () => {
      AudioEngine.toggleMusic();
    });
  }

  // ==========================================================================
  // 9. CARD 01 — BỨC THƯ TOÀN KHUNG (4 CHỨC NĂNG TƯƠNG TÁC NGAY TRÊN THƯ)
  // ==========================================================================
  function initEnvelopeCard() {
    const card = $("#envelope-card");
    const sealBtn = $("#wax-seal-btn");
    const closeBtn = $("#letter-close-btn");
    const stampBtn = $("#postage-stamp");
    const postmarkBtn = $("#postmark-seal");
    const psPopover = $("#secret-ps-popover");
    const psClose = $("#ps-close-x");
    const miniPhoto = $("#letter-mini-photo");
    const letterSheet = $("#letter-sheet");

    // CHỨC NĂNG 1: Chạm con dấu sáp đỏ (hoặc thân phong bì) -> Hiệu ứng mở thư 3D nhiều tầng tuyệt đẹp
    const flap = $("#env-top-flap");
    const glow = card?.querySelector(".envelope-magic-glow");

    function openEnvelope() {
      if (state.envelopeOpen) return;
      state.envelopeOpen = true;
      if (psPopover) psPopover.hidden = true;

      AudioEngine.playSfx("wax");
      const sealRect = sealBtn.getBoundingClientRect();
      const cx = sealRect.left + sealRect.width / 2;
      const cy = sealRect.top + sealRect.height / 2;

      FxEngine.launchFirework(cx, cy);
      spawnFloatingEmojis(sealBtn, ["✨", "🎄", "❄️", "💌"], 16);
      fireFestiveConfetti(
        { x: cx / window.innerWidth, y: cy / window.innerHeight },
        100,
        75
      );

      card.classList.add("is-open");
      letterSheet?.setAttribute("aria-hidden", "false");

      // Chuỗi animation mở thư 3D 4 giai đoạn siêu mượt bằng GSAP
      if (window.gsap && letterSheet && flap) {
        window.gsap.killTweensOf([flap, letterSheet, glow]);
        const tl = window.gsap.timeline();

        tl.set(letterSheet, { zIndex: 5, opacity: 0, y: 80, scale: 0.84, rotateX: -12 })
          .fromTo(flap, { rotateX: 0 }, { rotateX: 176, duration: 0.78, ease: "power2.inOut" }, 0.05)
          .to(glow, { opacity: 1, duration: 0.55, ease: "power2.out" }, 0.25)
          // Giai đoạn kéo lá thư trồi lên từ trong khe phong bì
          .to(letterSheet, { opacity: 1, y: -56, scale: 0.92, rotateX: -4, duration: 0.52, ease: "power2.out" }, 0.36)
          // Đưa lá thư ra phía trước phong bì và hạ xuống chính giữa rõ nét
          .set(letterSheet, { zIndex: 24 })
          .to(letterSheet, { y: 0, scale: 1, rotateX: 0, duration: 0.62, ease: "back.out(1.25)" }, "+=0.02");
      }

      // Tự động bật nhạc nền mượt mà khi mở bức thư lần đầu (nếu em chưa tự tắt nhạc)
      if (!state.isMusicPlaying && !state.userPausedMusic) {
        AudioEngine.startMusic();
      }

      showToast("💌 Bức thư Giáng Sinh đã mở ra gửi tặng em!");
    }

    function closeEnvelope() {
      if (!state.envelopeOpen) return;
      state.envelopeOpen = false;
      AudioEngine.playSfx("whoosh");

      if (window.gsap && letterSheet && flap) {
        window.gsap.killTweensOf([flap, letterSheet, glow]);
        const tl = window.gsap.timeline({
          onComplete: () => {
            card.classList.remove("is-open");
            letterSheet.setAttribute("aria-hidden", "true");
            window.gsap.set([flap, letterSheet, glow], { clearProps: "all" });
          }
        });
        tl.to(letterSheet, { y: -42, scale: 0.9, duration: 0.32, ease: "power2.in" })
          .set(letterSheet, { zIndex: 5 })
          .to(letterSheet, { y: 72, opacity: 0, scale: 0.84, duration: 0.38, ease: "power2.in" })
          .to(glow, { opacity: 0, duration: 0.3 }, "-=0.25")
          .to(flap, { rotateX: 0, duration: 0.55, ease: "power2.inOut" }, "-=0.18");
      } else {
        card.classList.remove("is-open");
        letterSheet?.setAttribute("aria-hidden", "true");
      }

      showToast("✉️ Đã gấp gọn bức thư — chạm con dấu sáp để mở lại nhé!");
    }

    sealBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      openEnvelope();
    });
    sealBtn?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
    });
    // Chạm trực tiếp vào thân phong bì khi đang đóng cũng mở thư mượt mà
    card?.addEventListener("click", (e) => {
      if (state.envelopeOpen) return;
      if (e.target.closest("#postage-stamp, #postmark-seal, #secret-ps-popover, #wax-seal-btn")) return;
      openEnvelope();
    });
    closeBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      closeEnvelope();
    });

    // CHỨC NĂNG 2: Chạm Tem Thư Bắc Cực -> Đổi bộ sưu tập tem Noel
    const STAMPS = [
      { icon: "🎄", code: "NOEL 26", msg: "🎄 Tem Cây Thông Bắc Cực: Giáng Sinh vui vẻ nhé!" },
      { icon: "🦌", code: "RUDOLF", msg: "🦌 Tem Tuần Lộc Mũi Đỏ: Giao lời chúc tốc hành tới em!" },
      { icon: "⛄", code: "WINTER", msg: "⛄ Tem Người Tuyết Nhỏ: Gửi em thật nhiều hơi ấm mùa đông!" },
      { icon: "🎁", code: "MERRY", msg: "🎁 Tem Hộp Quà Bắc Cực: Chúc em mùa lễ hội ngập tràn niềm vui!" }
    ];

    function cycleStamp() {
      state.stampIdx = (state.stampIdx + 1) % STAMPS.length;
      const item = STAMPS[state.stampIdx];
      $("#stamp-icon").textContent = item.icon;
      $("#stamp-label").textContent = item.code;
      bounceElement(stampBtn);
      AudioEngine.playSfx("pop");
      spawnFloatingEmojis(stampBtn, [item.icon, "✨"], 6);
      showToast(item.msg);
    }

    stampBtn?.addEventListener("click", (e) => { e.stopPropagation(); cycleStamp(); });
    stampBtn?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cycleStamp(); }
    });

    // CHỨC NĂNG 3: Chạm Dấu Bưu Điện -> Hiện lời nhắn P.S. bí mật & bắn tim bay
    function togglePostmarkSecret() {
      if (!psPopover) return;
      const willOpen = psPopover.hidden;
      psPopover.hidden = !willOpen;
      AudioEngine.playSfx("sparkle");
      bounceElement(postmarkBtn);
      spawnFloatingEmojis(postmarkBtn, ["💌", "✨", "❄️"], 8);
    }

    postmarkBtn?.addEventListener("click", (e) => { e.stopPropagation(); togglePostmarkSecret(); });
    postmarkBtn?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); togglePostmarkSecret(); }
    });
    psClose?.addEventListener("click", () => { if (psPopover) psPopover.hidden = true; });

    // CHỨC NĂNG 4: Chạm ảnh Mini Polaroid trên lá thư -> Phóng to ảnh kỷ niệm
    miniPhoto?.addEventListener("click", (e) => {
      e.stopPropagation();
      const first = GIRLFRIEND_PHOTOS[0];
      if (first) openPhotoLightbox(first.src, first.caption);
      AudioEngine.playSfx("pop");
      spawnFloatingEmojis(miniPhoto, ["✨", "📸"], 8);
    });
  }

  // ==========================================================================
  // 10. CARD 02 — NGƯỜI TUYẾT (ĐÈN LỒNG + NHIỆT KẾ + ÔM + LẬT 3D CÀO TUYẾT)
  // ==========================================================================
  function initSnowmanCard() {
    const flipScene = $("#snowman-flip-scene");
    const snowmanCard = $("#snowman-card");
    const snowmanImg = $("#snowman-img");
    const lanternBtn = $("#lantern-hotspot");
    const firefliesBox = $("#snowman-fireflies");
    const warmthBtn = $("#warmth-meter");
    const warmthIcon = $("#warmth-icon");
    const warmthTemp = $("#warmth-temp");
    const hugBtn = $("#hug-btn");
    const hugCounterText = $("#hug-counter-text");
    const flipBtn = $("#flip-snowman-btn");
    const flipBackBtn = $("#flip-snowman-back-btn");
    const resetScratchBtn = $("#reset-scratch-btn");

    // CHỨC NĂNG 1: Chạm đèn lồng sưởi ấm -> Bật ánh đèn vàng & đom đóm ấm áp
    function spawnFirefly() {
      if (!firefliesBox || !state.lanternLit) return;
      const dot = document.createElement("span");
      dot.className = "firefly-dot";
      dot.style.left = `${22 + Math.random() * 56}%`;
      dot.style.bottom = `${18 + Math.random() * 25}%`;
      dot.style.setProperty("--dx", `${(Math.random() - 0.5) * 90}px`);
      firefliesBox.appendChild(dot);
      setTimeout(() => dot.remove(), 2850);
    }

    lanternBtn?.addEventListener("click", () => {
      state.lanternLit = !state.lanternLit;
      snowmanCard.classList.toggle("lantern-lit", state.lanternLit);
      bounceElement(snowmanImg);
      AudioEngine.playSfx("sparkle");

      const tip = lanternBtn.querySelector(".hotspot-tip");
      if (tip) tip.textContent = state.lanternLit ? "Đèn đang ấm" : "Thắp đèn";

      if (state.lanternLit) {
        for (let i = 0; i < 6; i++) setTimeout(spawnFirefly, i * 160);
        state.fireflyInterval = setInterval(spawnFirefly, 460);
        showToast("🏮 Đã thắp đèn lồng vàng sưởi ấm cho em rồi nhé!");
      } else {
        clearInterval(state.fireflyInterval);
        showToast("🌙 Đèn lồng dịu xuống rồi — chạm lại để thắp sáng nhé!");
      }
    });

    // CHỨC NĂNG 2: Nhiệt kế ủ ấm bàn tay
    const WARMTH_LEVELS = [
      { temp: "14°C", icon: "❄️", warm: false, msg: "❄️ Trời đang hơi lạnh (14°C) — chạm nữa để ủ ấm nhé!" },
      { temp: "22°C", icon: "🧣", warm: false, msg: "🧣 Quàng thêm khăn đỏ ấm áp lên 22°C rồi!" },
      { temp: "28°C", icon: "☕", warm: true, msg: "☕ Thêm ly ca cao nóng — ấm lên 28°C luôn!" },
      { temp: "32°C", icon: "🔥", warm: true, msg: "🔥 32°C — Ấm áp như ngồi cạnh lò sưởi thưởng thức ca cao nóng!" }
    ];

    warmthBtn?.addEventListener("click", () => {
      state.warmthStep = (state.warmthStep + 1) % WARMTH_LEVELS.length;
      const lvl = WARMTH_LEVELS[state.warmthStep];
      warmthIcon.textContent = lvl.icon;
      warmthTemp.textContent = lvl.temp;
      warmthBtn.classList.toggle("is-warm", lvl.warm);
      bounceElement(warmthBtn);
      AudioEngine.playSfx("pop");
      spawnFloatingEmojis(warmthBtn, [lvl.icon, "✨", "❄️"], 7);
      showToast(lvl.msg);
    });

    // CHỨC NĂNG 3: Nhận hơi ấm & lời chúc mùa đông
    hugBtn?.addEventListener("click", () => {
      state.hugCount++;
      bounceElement(snowmanImg);
      AudioEngine.playSfx("pop");
      spawnFloatingEmojis(hugBtn, ["☕", "🧣", "⛄", "✨"], 10);

      const msgs = SNOWMAN_CONFIG.hugMessages || ["Gửi em thật nhiều hơi ấm mùa đông!"];
      const msg = msgs[(state.hugCount - 1) % msgs.length];
      if (hugCounterText) {
        hugCounterText.textContent = `Đã gửi ${state.hugCount} lời chúc ấm áp tới ${RECEIVER_NAME} ☕✨`;
      }
      showToast(msg);
      if (state.hugCount % 3 === 0) {
        fireFestiveConfetti({ x: 0.5, y: 0.65 }, 72, 42);
      }
    });

    // CHỨC NĂNG 4: Lật thẻ 3D sang mặt sau & Cào lớp tuyết mờ lộ bí mật
    flipBtn?.addEventListener("click", () => {
      flipScene.classList.add("is-flipped");
      AudioEngine.playSfx("whoosh");
      setTimeout(() => {
        if (!state.scratchInited) {
          initScratchCanvas();
          state.scratchInited = true;
        }
      }, 360);
    });

    flipBackBtn?.addEventListener("click", () => {
      flipScene.classList.remove("is-flipped");
      AudioEngine.playSfx("whoosh");
    });

    resetScratchBtn?.addEventListener("click", () => {
      paintSnowFrostLayer();
      AudioEngine.playSfx("sparkle");
      showToast("❄️ Đã phủ lớp tuyết mới tinh — cào tiếp nhé!");
    });
  }

  // Canvas cào lớp tuyết mờ ở mặt sau thẻ 02
  let scratchCtx = null;
  let scratchCanvas = null;

  function paintSnowFrostLayer() {
    if (!scratchCanvas || !scratchCtx) return;
    const w = scratchCanvas.width;
    const h = scratchCanvas.height;
    state.scratchCelebrated = false;

    scratchCtx.globalCompositeOperation = "source-over";
    const grad = scratchCtx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#d7eef0");
    grad.addColorStop(0.5, "#eef7f8");
    grad.addColorStop(1, "#cfe4e8");
    scratchCtx.fillStyle = grad;
    scratchCtx.fillRect(0, 0, w, h);

    // Họa tiết bông tuyết trang trí lên lớp cào
    scratchCtx.fillStyle = "rgba(255, 255, 255, 0.72)";
    for (let i = 0; i < 42; i++) {
      scratchCtx.beginPath();
      scratchCtx.arc(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 4, 0, Math.PI * 2);
      scratchCtx.fill();
    }

    scratchCtx.fillStyle = "#3d6b6e";
    scratchCtx.font = "700 15px 'Be Vietnam Pro', sans-serif";
    scratchCtx.textAlign = "center";
    scratchCtx.fillText("❄️ Cào lớp tuyết này để đọc bí mật ❄️", w / 2, h / 2 - 4);
    scratchCtx.font = "500 12px 'Be Vietnam Pro', sans-serif";
    scratchCtx.fillStyle = "#5c888b";
    scratchCtx.fillText("(Giữ & kéo ngón tay hoặc chuột)", w / 2, h / 2 + 20);

    const pctEl = $("#scratch-percent");
    if (pctEl) pctEl.textContent = "Đã cào 0%";
  }

  function initScratchCanvas() {
    scratchCanvas = $("#scratch-canvas");
    const box = $("#scratch-box");
    if (!scratchCanvas || !box) return;

    const rect = box.getBoundingClientRect();
    scratchCanvas.width = Math.max(260, Math.round(rect.width));
    scratchCanvas.height = Math.max(240, Math.round(rect.height));
    scratchCtx = scratchCanvas.getContext("2d", { willReadFrequently: true });
    paintSnowFrostLayer();

    let isDrawing = false;
    let checkThrottle = 0;

    function scratchAt(clientX, clientY) {
      const r = scratchCanvas.getBoundingClientRect();
      const x = ((clientX - r.left) / r.width) * scratchCanvas.width;
      const y = ((clientY - r.top) / r.height) * scratchCanvas.height;

      scratchCtx.globalCompositeOperation = "destination-out";
      const brush = scratchCtx.createRadialGradient(x, y, 4, x, y, 26);
      brush.addColorStop(0, "rgba(0,0,0,1)");
      brush.addColorStop(1, "rgba(0,0,0,0)");
      scratchCtx.fillStyle = brush;
      scratchCtx.beginPath();
      scratchCtx.arc(x, y, 26, 0, Math.PI * 2);
      scratchCtx.fill();

      checkThrottle++;
      if (checkThrottle % 8 === 0) updateScratchPercent();
    }

    function updateScratchPercent() {
      const data = scratchCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
      let cleared = 0;
      const total = data.length / 16; // mẫu mỗi 4 pixel cho siêu mượt
      for (let i = 3; i < data.length; i += 16) {
        if (data[i] < 120) cleared++;
      }
      const pct = Math.min(100, Math.round((cleared / total) * 100));
      const pctEl = $("#scratch-percent");
      if (pctEl) pctEl.textContent = `Đã cào ${pct}%`;

      if (pct >= 52 && !state.scratchCelebrated) {
        state.scratchCelebrated = true;
        AudioEngine.playSfx("wax");
        fireFestiveConfetti({ x: 0.5, y: 0.55 }, 85, 55);
        showToast("🎄 Em đã mở khóa trọn vẹn lời nhắn bí mật dưới lớp tuyết rồi!");
      }
    }

    scratchCanvas.addEventListener("pointerdown", (e) => {
      isDrawing = true;
      scratchCanvas.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });
    scratchCanvas.addEventListener("pointermove", (e) => {
      if (isDrawing) scratchAt(e.clientX, e.clientY);
    });
    scratchCanvas.addEventListener("pointerup", () => { isDrawing = false; });
    scratchCanvas.addEventListener("pointercancel", () => { isDrawing = false; });
  }

  // ==========================================================================
  // 11. CARD 03 — GÓC ẢNH POLAROID 3D KỶ NIỆM (4+ TƯƠNG TÁC)
  // ==========================================================================
  function renderGalleryPhoto(idx, animate = true) {
    const photos = Array.isArray(GIRLFRIEND_PHOTOS) && GIRLFRIEND_PHOTOS.length
      ? GIRLFRIEND_PHOTOS
      : [{ src: "./assets/em-yeu.jpg", caption: "Khoảnh khắc đáng nhớ ✨", date: "Noel 2026", note: "" }];

    state.photoIdx = ((idx % photos.length) + photos.length) % photos.length;
    const item = photos[state.photoIdx];
    const frame = $("#polaroid-frame");
    const img = $("#gallery-main-img");
    const cap = $("#gallery-caption");
    const date = $("#gallery-date");
    const note = $("#gallery-note");
    const pill = $("#photo-index-pill");

    const applyData = () => {
      if (img) {
        img.src = item.src;
        img.onerror = () => { img.src = "./assets/em-yeu-1.svg"; };
      }
      if (cap) cap.textContent = item.caption || "";
      if (date) date.textContent = item.date || "";
      if (note) note.textContent = item.note || "";
      if (pill) pill.textContent = `${state.photoIdx + 1} / ${photos.length}`;
    };

    if (animate && frame) {
      frame.classList.add("is-flipping");
      setTimeout(() => {
        applyData();
        frame.classList.remove("is-flipping");
      }, 220);
    } else {
      applyData();
    }
  }

  function initGalleryCard() {
    const photoWrap = $("#polaroid-photo-wrap");
    const stickerLayer = $("#sticker-layer");
    const bigHeart = $("#big-heart-pop");
    const loveBtn = $("#photo-love-btn");
    const loveCount = $("#photo-love-count");
    const nextBtn = $("#next-photo-btn");
    const zoomBtn = $("#zoom-photo-btn");
    const clearStickersBtn = $("#clear-stickers-btn");

    // CHỨC NĂNG 1: Đổi hiệu ứng mùa đông trực tiếp trên ảnh
    $$("[data-filter]").forEach((chip) => {
      chip.addEventListener("click", () => {
        $$("[data-filter]").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        photoWrap.classList.remove("filter-snow", "filter-bokeh", "filter-hearts", "filter-vintage");
        photoWrap.classList.add(`filter-${chip.dataset.filter}`);
        AudioEngine.playSfx("sparkle");
      });
    });

    // CHỨC NĂNG 2: Chọn & Dán sticker Giáng Sinh trực tiếp lên ảnh Polaroid
    $$("[data-sticker]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("[data-sticker]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.selectedSticker = btn.dataset.sticker;
        AudioEngine.playSfx("tick");
      });
    });

    clearStickersBtn?.addEventListener("click", () => {
      if (stickerLayer) stickerLayer.innerHTML = "";
      AudioEngine.playSfx("whoosh");
      showToast("✨ Đã làm sạch khung ảnh Polaroid!");
    });

    // Click 1 lần lên ảnh -> dán sticker; Double-click -> thả tim khổng lồ!
    let lastTap = 0;
    photoWrap?.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      const now = Date.now();
      if (now - lastTap < 310) {
        triggerPhotoLove();
        lastTap = 0;
        return;
      }
      lastTap = now;

      const rect = photoWrap.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;

      const st = document.createElement("span");
      st.className = "stamped-sticker";
      st.textContent = state.selectedSticker;
      st.style.left = `${px}%`;
      st.style.top = `${py}%`;
      st.style.setProperty("--rot", `${(Math.random() - 0.5) * 32}deg`);
      stickerLayer?.appendChild(st);
      AudioEngine.playSfx("pop");
    });

    // CHỨC NĂNG 3: Thả tim & lời khen dễ thương cho khung ảnh
    function triggerPhotoLove() {
      state.photoLoves++;
      if (loveCount) loveCount.textContent = state.photoLoves;
      if (bigHeart) {
        bigHeart.classList.remove("animate");
        void bigHeart.offsetWidth;
        bigHeart.classList.add("animate");
      }
      AudioEngine.playSfx("pop");
      spawnFloatingEmojis(loveBtn, ["❤️", "✨", "🌟"], 9);

      const list = GALLERY_CONFIG.compliments || ["Ảnh chụp siêu chill luôn! ✨"];
      showToast(list[state.photoLoves % list.length]);
    }

    loveBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerPhotoLove();
    });

    // CHỨC NĂNG 4: Lật ảnh Polaroid 3D tiếp theo & Phóng to ảnh
    nextBtn?.addEventListener("click", () => {
      const photos = Array.isArray(GIRLFRIEND_PHOTOS) ? GIRLFRIEND_PHOTOS : [];
      if (photos.length <= 1) {
        // Nếu có 1 ảnh, tạo hiệu ứng lật Polaroid 3D vui mắt + xoay vòng câu caption dễ thương
        const frame = $("#polaroid-frame");
        const list = GALLERY_CONFIG.compliments || ["Khoảnh khắc mùa đông cực chill ✨"];
        const cap = $("#gallery-caption");
        frame?.classList.add("is-flipping");
        setTimeout(() => {
          state.photoLoves++;
          if (cap) cap.textContent = list[state.photoLoves % list.length];
          frame?.classList.remove("is-flipping");
        }, 220);
        AudioEngine.playSfx("sparkle");
        spawnFloatingEmojis(nextBtn, ["✨", "📸", "🎄"], 8);
        showToast(list[state.photoLoves % list.length]);
        return;
      }
      renderGalleryPhoto(state.photoIdx + 1, true);
      if (stickerLayer) stickerLayer.innerHTML = "";
      AudioEngine.playSfx("whoosh");
    });

    zoomBtn?.addEventListener("click", () => {
      const photos = GIRLFRIEND_PHOTOS || [];
      const cur = photos[state.photoIdx];
      if (cur) openPhotoLightbox(cur.src, cur.caption);
    });
  }

  // ==========================================================================
  // 12. CARD 04 — ÔNG GIÀ NOEL & TUẦN LỘC MŨI ĐỎ (4+ TƯƠNG TÁC)
  // ==========================================================================
  function renderWish(idx, animate = true) {
    const wishes = SANTA_CONFIG.wishes || ["Chúc em Giáng Sinh thật hạnh phúc!"];
    state.wishIdx = ((idx % wishes.length) + wishes.length) % wishes.length;
    const box = $("#wish-card-box");
    const counter = $("#wish-counter");
    const text = $("#wish-text");

    const apply = () => {
      if (counter) counter.textContent = `Điều ước ${state.wishIdx + 1} / ${wishes.length}`;
      if (text) text.textContent = wishes[state.wishIdx];
    };

    if (animate && box) {
      box.classList.add("is-switching");
      setTimeout(() => {
        apply();
        box.classList.remove("is-switching");
      }, 170);
    } else {
      apply();
    }
  }

  function launchFlyingSleigh() {
    const sleigh = $("#flying-sleigh");
    if (!sleigh) return;
    AudioEngine.playSfx("bell");

    if (window.gsap) {
      window.gsap.killTweensOf(sleigh);
      window.gsap.fromTo(
        sleigh,
        { x: 0, y: 0, opacity: 1, rotate: -6 },
        {
          x: window.innerWidth + 520,
          y: -48,
          rotate: 4,
          duration: 3.1,
          ease: "power1.inOut",
          onComplete: () => { sleigh.style.opacity = "0"; }
        }
      );
    } else {
      sleigh.style.transition = "transform 2.8s ease-in-out, opacity 0.4s";
      sleigh.style.opacity = "1";
      sleigh.style.transform = `translateX(${window.innerWidth + 460}px)`;
      setTimeout(() => {
        sleigh.style.transition = "none";
        sleigh.style.opacity = "0";
        sleigh.style.transform = "translateX(0)";
      }, 3000);
    }
  }

  function initSantaCard() {
    const santaImg = $("#santa-img");
    const hatBtn = $("#santa-hat-hotspot");
    const noseBtn = $("#rudolf-nose-hotspot");
    const bubble = $("#santa-bubble");
    const bellsBar = $("#hanging-bells");
    const ringBtn = $("#ring-bell-btn");
    const nextWishBtn = $("#next-wish-btn");
    const wishStarBtn = $("#wish-star-btn");
    let bubbleTimer = null;

    // CHỨC NĂNG 1: Chạm Ông Già Noel -> Bong bóng thoại Ho Ho Ho!
    hatBtn?.addEventListener("click", () => {
      const quotes = SANTA_CONFIG.santaQuotes || ["Ho Ho Ho! Giáng Sinh vui vẻ nhé!"];
      const quote = quotes[state.santaQuoteIdx % quotes.length];
      state.santaQuoteIdx++;
      if (bubble) {
        bubble.textContent = quote;
        bubble.hidden = false;
        clearTimeout(bubbleTimer);
        bubbleTimer = setTimeout(() => { bubble.hidden = true; }, 4200);
      }
      bounceElement(santaImg);
      AudioEngine.playSfx("pop");
      spawnFloatingEmojis(hatBtn, ["🎅", "✨", "🎄"], 7);
    });

    // CHỨC NĂNG 2: Chạm mũi đỏ chú tuần lộc -> Phóng xe tuần lộc bay ngang trời!
    noseBtn?.addEventListener("click", () => {
      bounceElement(santaImg);
      launchFlyingSleigh();
      spawnFloatingEmojis(noseBtn, ["🦌", "✨", "🔴", "⭐"], 10);
      showToast("🦌 Mũi đỏ phát sáng! Chuyến xe tuần lộc đang bay tới giao điều ước!");
    });

    // CHỨC NĂNG 3: Rung chuông tuần lộc
    ringBtn?.addEventListener("click", () => {
      AudioEngine.playSfx("bell");
      if (bellsBar) {
        bellsBar.classList.remove("is-ringing");
        void bellsBar.offsetWidth;
        bellsBar.classList.add("is-ringing");
      }
      bounceElement(santaImg);
      spawnFloatingEmojis(ringBtn, ["🔔", "✨", "⭐", "🎵"], 12);
      showToast("🔔 Leng keng leng keng! Chuông tuần lộc gọi bình an tới cho em!");
    });

    // CHỨC NĂNG 4: Đổi điều ước tiếp theo
    nextWishBtn?.addEventListener("click", () => {
      renderWish(state.wishIdx + 1, true);
      AudioEngine.playSfx("tick");
    });

    // CHỨC NĂNG 5: Chạm ngôi sao trên hộp điều ước -> Bắn sao băng gửi điều ước lên trời!
    wishStarBtn?.addEventListener("click", () => {
      FxEngine.launchShootingStar();
      spawnFloatingEmojis(wishStarBtn, ["⭐", "🌠", "✨"], 9);
      showToast("🌠 Điều ước đã theo sao băng bay lên bầu trời đêm Giáng Sinh!");
    });
  }

  // ==========================================================================
  // 13. CARD 05 — MÓN QUÀ CUỐI (NƠ PHÁO HOA + NẾN + VÒNG QUAY + MỞ HỘP QUÀ)
  // ==========================================================================
  function renderGiftPreview(idx) {
    const gifts = GIFT_CONFIG.dateGifts || [];
    if (!gifts.length) return;
    state.giftIdx = ((idx % gifts.length) + gifts.length) % gifts.length;
    const item = gifts[state.giftIdx];

    const em = $("#roulette-emoji");
    const title = $("#roulette-title");
    const sub = $("#roulette-sub");
    if (em) em.textContent = item.emoji;
    if (title) title.textContent = item.title;
    if (sub) sub.textContent = item.detail;
  }

  function populateGiftModal() {
    const gifts = GIFT_CONFIG.dateGifts || [];
    const item = gifts[state.giftIdx] || {
      emoji: "🎁",
      title: "Món Quà Giáng Sinh Đặc Biệt",
      detail: "Gửi tặng em thật nhiều niềm vui và may mắn mùa lễ hội!"
    };
    const em = $("#modal-voucher-emoji");
    const title = $("#modal-gift-title");
    const detail = $("#modal-gift-detail");
    if (em) em.textContent = item.emoji;
    if (title) title.textContent = item.title;
    if (detail) detail.textContent = item.detail;
  }

  function initGiftCard() {
    const bowBtn = $("#gift-bow-btn");
    const candleBtn = $("#candle-widget");
    const candleLabel = $("#candle-label");
    const giftImg = $("#gift-img");
    const rouletteBox = $("#gift-roulette-box");
    const openGiftBtn = $("#open-gift-btn");
    const spinGiftBtn = $("#spin-gift-btn");

    const giftModal = $("#gift-modal");
    const closeGiftModalBtn = $("#close-gift-modal");
    const modalFireworkBtn = $("#modal-firework-btn");
    const modalRerollBtn = $("#modal-reroll-btn");

    // CHỨC NĂNG 1: Nơ đỏ đỉnh thẻ -> Bắn pháo hoa đêm Giáng Sinh!
    bowBtn?.addEventListener("click", () => {
      FxEngine.launchFireworksShow();
      spawnFloatingEmojis(bowBtn, ["🎆", "✨", "🎀", "🎄"], 12);
      showToast("🎆 Pháo hoa đêm Giáng Sinh rực rỡ gửi tặng em!");
    });

    // CHỨC NĂNG 2: Ngọn nến Giáng Sinh -> Thổi nến ước nguyện / Thắp lại nến
    candleBtn?.addEventListener("click", () => {
      state.candleLit = !state.candleLit;
      candleBtn.classList.toggle("lit", state.candleLit);

      if (!state.candleLit) {
        candleBtn.classList.remove("just-blown");
        void candleBtn.offsetWidth;
        candleBtn.classList.add("just-blown");
        if (candleLabel) candleLabel.textContent = "Thắp lại nến";
        AudioEngine.playSfx("whoosh");
        FxEngine.launchShootingStar();
        showToast("🕯️ Em vừa thổi nến — chúc mọi điều ước tốt lành của em đều thành hiện thực! ✨");
      } else {
        if (candleLabel) candleLabel.textContent = "Thổi nến ước";
        AudioEngine.playSfx("sparkle");
        spawnFloatingEmojis(candleBtn, ["✨", "🕯️", "💛"], 6);
        showToast("🕯️ Ngọn nến Giáng Sinh ấm áp đã sáng lại rồi!");
      }
    });

    // CHỨC NĂNG 3: Vòng quay Đổi Kèo Vui Giáng Sinh
    function spinGiftRoulette(onDone) {
      const gifts = GIFT_CONFIG.dateGifts || [];
      if (state.isSpinningGift || gifts.length < 2) return;
      state.isSpinningGift = true;
      rouletteBox?.classList.add("is-spinning");

      let steps = 0;
      const totalSteps = 12 + Math.floor(Math.random() * 6);
      const timer = setInterval(() => {
        steps++;
        renderGiftPreview(state.giftIdx + 1);
        AudioEngine.playSfx("tick");

        if (steps >= totalSteps) {
          clearInterval(timer);
          state.isSpinningGift = false;
          rouletteBox?.classList.remove("is-spinning");
          AudioEngine.playSfx("sparkle");
          fireFestiveConfetti({ x: 0.5, y: 0.72 }, 70, 45);
          showToast(`🎁 Trúng ngay: ${gifts[state.giftIdx].title}!`);
          if (typeof onDone === "function") onDone();
        }
      }, 95);
    }

    spinGiftBtn?.addEventListener("click", () => spinGiftRoulette());

    // CHỨC NĂNG 4: Mở hộp quà bí mật -> Pháo hoa + Confetti + Golden Ticket Modal
    openGiftBtn?.addEventListener("click", () => {
      bounceElement(giftImg);
      populateGiftModal();
      if (giftModal) giftModal.hidden = false;
      FxEngine.launchFireworksShow();
      fireFestiveConfetti({ x: 0.5, y: 0.5 }, 115, 85);
      AudioEngine.playSfx("wax");
    });

    closeGiftModalBtn?.addEventListener("click", () => {
      if (giftModal) giftModal.hidden = true;
    });
    giftModal?.addEventListener("click", (e) => {
      if (e.target === giftModal) giftModal.hidden = true;
    });

    modalFireworkBtn?.addEventListener("click", () => {
      FxEngine.launchFireworksShow();
      fireFestiveConfetti({ x: 0.5, y: 0.45 }, 120, 75);
    });

    modalRerollBtn?.addEventListener("click", () => {
      renderGiftPreview(state.giftIdx + 1);
      populateGiftModal();
      AudioEngine.playSfx("sparkle");
      fireFestiveConfetti({ x: 0.5, y: 0.5 }, 75, 40);
    });
  }

  // ==========================================================================
  // 14. LIGHTBOX PHÓNG TO ẢNH KỶ NIỆM
  // ==========================================================================
  function openPhotoLightbox(src, caption = "") {
    const modal = $("#photo-modal");
    const img = $("#lightbox-img");
    const cap = $("#lightbox-caption");
    if (!modal || !img) return;
    img.src = src;
    if (cap) cap.textContent = caption;
    modal.hidden = false;
  }

  function initPhotoLightbox() {
    const modal = $("#photo-modal");
    const closeBtn = $("#close-photo-modal");
    closeBtn?.addEventListener("click", () => { modal.hidden = true; });
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (modal) modal.hidden = true;
        const gm = $("#gift-modal");
        if (gm) gm.hidden = true;
      }
    });
  }

  // ==========================================================================
  // KHỞI CHẠY TOÀN BỘ ỨNG DỤNG
  // ==========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    hydrateFromConfig();
    initFairyLights();
    SnowEngine.init();
    FxEngine.init();
    initScrollAnd3D();
    initTopBarActions();
    initEnvelopeCard();
    initSnowmanCard();
    initGalleryCard();
    initSantaCard();
    initGiftCard();
    initPhotoLightbox();
  });
})();
