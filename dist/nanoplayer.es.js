const d = (h, t, e) => Math.min(e, Math.max(t, Number(h) || 0));
function c(h) {
  const t = Math.max(0, Math.floor(h || 0));
  return t >= 3600 ? `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}` : `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function u(h) {
  if (!h) return "";
  const t = new URL(h, document.baseURI);
  if (!["http:", "https:", "blob:", "file:"].includes(t.protocol))
    throw new TypeError("Unsupported media URL protocol");
  return t.href;
}
function n(h, t, e) {
  const i = document.createElement(h);
  return t && (i.className = t), e !== void 0 && (i.textContent = e), i;
}
function y(h, t) {
  const e = (i) => i.split(":").reduce((s, r) => s * 60 + Number(r), 0);
  return h.replace(/\r/g, "").split(/\n\s*\n/).flatMap((i) => {
    const s = i.split(`
`), r = s.findIndex((o) => o.includes(" --> "));
    if (r < 0 || !s[r + 1]) return [];
    const [l, a] = s[r].split(" --> ").map((o) => e(o.trim().split(/\s/)[0])), [p, g] = s[r + 1].trim().split("#xywh=");
    return Number.isFinite(l + a) ? [{ start: l, end: a, src: new URL(p, t).href, xywh: g?.split(",").map(Number) }] : [];
  });
}
const v = {
  play: "M9 5 20 12 9 19Z",
  pause: "M8 5v14M16 5v14",
  volume: "M11 5 6 9H3v6h3l5 4ZM15 8q5 4 0 8M18 5q8 7 0 14",
  mute: "M11 5 6 9H3v6h3l5 4ZM16 9l6 6m0-6-6 6",
  settings: "M4 7h16M4 17h16M9 4v6M15 14v6",
  fullscreen: "M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5",
  pip: "M3 4h18v16H3ZM12 11h7v7h-7Z",
  theater: "M3 6h18v12H3Z",
  restart: "M4 10a8 8 0 1 1 1 8M4 4v6h6",
  back: "M11 6 3 12l8 6ZM21 6l-8 6 8 6Z",
  next: "m3 6 8 6-8 6Zm10 0 8 6-8 6Z",
  captions: "M3 5h18v14H3ZM10 9H7v6h3m8-6h-3v6h3"
};
function m(h) {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("aria-hidden", "true");
  const e = document.createElementNS(t.namespaceURI, "path");
  return e.setAttribute("d", v[h] || v.play), t.append(e), t;
}
const b = {
  src: "",
  name: "",
  theme: "dark",
  controls: !0,
  volume: 1,
  playbackRate: 1,
  seekStep: 5,
  frameRate: 30,
  autoHide: 2500,
  playbackRates: [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4]
};
class k {
  constructor(t, e = {}) {
    if (this.container = typeof t == "string" ? document.querySelector(t) : t, !this.container) throw new Error("NanoPlayer: container not found");
    this.options = { ...b, ...e }, this.listeners = [], this.events = /* @__PURE__ */ new Map(), this.plugins = /* @__PURE__ */ new Map(), this.sourceId = 0, this.playlistIndex = 0, this.wrapper = n("div", "nano-player"), this.wrapper.tabIndex = 0, this.wrapper.setAttribute("role", "region"), this.wrapper.setAttribute("aria-label", e.name || "Video player"), this.video = n("video"), this.video.playsInline = !0, this.video.preload = "metadata", this.wrapper.append(this.video), this.container.append(this.wrapper), this.buildUI(), this.bindEvents();
    try {
      this.updateOptions(this.options), (e.plugins || []).forEach((i) => this.use(i));
    } catch (i) {
      throw this.destroy(), i;
    }
  }
  listen(t, e, i, s) {
    t.addEventListener(e, i, s), this.listeners.push(() => t.removeEventListener(e, i, s));
  }
  button(t, e, i) {
    const s = n("button", "nano-icon");
    return s.type = "button", s.title = t, s.setAttribute("aria-label", t), s.append(m(e)), this.listen(s, "click", () => {
      Promise.resolve().then(i).catch((r) => this.showError(r));
    }), s;
  }
  buildUI() {
    this.title = n("div", "nano-title"), this.bigPlay = this.button("Play video", "play", () => this.play()), this.bigPlay.classList.add("nano-big-play"), this.spinner = n("div", "nano-spinner"), this.spinner.setAttribute("aria-label", "Buffering"), this.feedback = n("div", "nano-feedback"), this.feedback.setAttribute("aria-live", "polite"), this.errorBox = n("div", "nano-error"), this.errorBox.hidden = !0, this.errorBox.setAttribute("role", "alert"), this.errorText = n("p"), this.errorBox.append(
      this.errorText,
      this.button("Retry playback", "restart", () => this.retry())
    ), this.controls = n("div", "nano-controls"), this.timeline = n("div", "nano-timeline"), this.buffered = n("div", "nano-buffered"), this.markers = n("div", "nano-chapters"), this.progress = n("input", "nano-progress"), Object.assign(this.progress, { type: "range", min: "0", max: "1000", step: "1", value: "0" }), this.progress.setAttribute("aria-label", "Seek"), this.preview = n("div", "nano-preview"), this.preview.hidden = !0, this.previewImage = n("div", "nano-preview-image"), this.previewTime = n("span"), this.preview.append(this.previewImage, this.previewTime), this.timeline.append(this.buffered, this.markers, this.progress, this.preview);
    const t = n("div", "nano-row"), e = n("div", "nano-left"), i = n("div", "nano-right");
    this.playBtn = this.button("Play", "play", () => this.togglePlay()), this.muteBtn = this.button("Mute", "volume", () => this.toggleMute()), this.volumeSlider = n("input", "nano-volume"), Object.assign(this.volumeSlider, { type: "range", min: "0", max: "1", step: ".01" }), this.volumeSlider.setAttribute("aria-label", "Volume"), this.timeDisplay = n("span", "nano-time", "0:00 / 0:00"), e.append(
      this.playBtn,
      this.button("Back 10 seconds", "back", () => this.skip(-10)),
      this.muteBtn,
      this.volumeSlider,
      this.timeDisplay
    ), this.settingsBtn = this.button("Settings", "settings", () => this.toggleSettings()), this.settingsBtn.setAttribute("aria-expanded", "false"), this.settings = n("div", "nano-settings"), this.settings.hidden = !0, this.speedSelect = this.select("Playback speed", (r) => this.setPlaybackRate(r)), this.qualitySelect = this.select("Quality", (r) => this.setQuality(Number(r))), this.captionSelect = this.select("Subtitles", (r) => this.setSubtitle(Number(r))), this.audioSelect = this.select("Audio track", (r) => this.setAudioTrack(Number(r))), this.chapterSelect = this.select("Chapter", (r) => this.seek(Number(r))), this.skipSelect = this.select("Seek interval", (r) => {
      this.options.seekStep = Number(r);
    }), this.fillSelect(
      this.skipSelect,
      [5, 10, 30].map((r) => [r, `${r} seconds`])
    ), this.loopInput = n("input"), this.loopInput.type = "checkbox";
    const s = n("label", "", "Repeat video");
    s.append(this.loopInput), this.settings.append(s), this.listen(this.loopInput, "change", () => {
      this.video.loop = this.loopInput.checked;
    }), this.settings.append(this.button("Restart video", "restart", () => this.restart())), this.captionBtn = this.button("Toggle subtitles", "captions", () => this.toggleSubtitles()), this.pipBtn = this.button("Picture in picture", "pip", () => this.togglePiP()), this.fullscreenBtn = this.button("Fullscreen", "fullscreen", () => this.toggleFullscreen()), i.append(
      this.captionBtn,
      this.settingsBtn,
      this.button("Theater mode", "theater", () => this.toggleTheater()),
      this.pipBtn,
      this.fullscreenBtn
    ), t.append(e, i), this.controls.append(this.timeline, t, this.settings), this.wrapper.append(
      this.title,
      this.bigPlay,
      this.spinner,
      this.feedback,
      this.errorBox,
      this.controls
    ), this.pipBtn.hidden = !document.pictureInPictureEnabled || !this.video.requestPictureInPicture, this.fullscreenBtn.hidden = !(this.wrapper.requestFullscreen && document.fullscreenEnabled !== !1) && !this.video.webkitEnterFullscreen;
  }
  select(t, e) {
    const i = n("label", "", t), s = n("select");
    return s.setAttribute("aria-label", t), i.append(s), this.settings.append(i), this.listen(s, "change", () => {
      try {
        e(s.value);
      } catch (r) {
        this.showError(r);
      }
    }), s;
  }
  fillSelect(t, e) {
    t.replaceChildren(
      ...e.map(([i, s]) => {
        const r = n("option", "", s);
        return r.value = String(i), r;
      })
    );
  }
  bindEvents() {
    const t = this.video;
    for (const e of [
      "play",
      "pause",
      "ended",
      "timeupdate",
      "volumechange",
      "ratechange",
      "loadedmetadata",
      "durationchange",
      "progress",
      "waiting",
      "playing",
      "canplay",
      "seeking",
      "seeked"
    ])
      this.listen(t, e, () => {
        if (this.wrapper.classList.toggle("is-playing", !t.paused && !t.ended), ["waiting", "seeking"].includes(e) && this.wrapper.classList.add("is-loading"), ["playing", "canplay", "seeked", "pause", "ended"].includes(e) && this.wrapper.classList.remove("is-loading"), this.playBtn.replaceChildren(m(t.paused ? "play" : "pause")), this.playBtn.setAttribute("aria-label", t.paused ? "Play" : "Pause"), this.bigPlay.tabIndex = t.paused ? 0 : -1, this.bigPlay.setAttribute("aria-hidden", String(!t.paused)), this.volumeSlider.value = String(t.muted ? 0 : t.volume), this.muteBtn.replaceChildren(m(t.muted || !t.volume ? "mute" : "volume")), this.muteBtn.setAttribute("aria-label", t.muted ? "Unmute" : "Mute"), this.speedSelect.value = String(t.playbackRate), this.updateTime(), e === "volumechange" && this.options.persistVolume)
          try {
            localStorage.setItem("nanoplayer-volume", String(t.volume));
          } catch {
          }
        e === "play" && (this.wake(), this.animateProgress()), e === "playing" && (this.errorBox.hidden = !0, this.wrapper.classList.remove("has-error")), (e === "pause" || e === "ended") && cancelAnimationFrame(this.animationFrame), e === "loadedmetadata" && this.refreshAudio(), this.emit(
          e,
          e === "timeupdate" ? t.currentTime : e === "volumechange" ? t.volume : e === "ratechange" ? t.playbackRate : void 0
        ), e === "ended" && (this.announce("Playback complete"), t.loop || this.next());
      });
    this.listen(
      t,
      "error",
      () => this.showError(
        new Error(
          t.error?.message || "This video could not be played. Check the source or try again."
        )
      )
    ), this.listen(
      this.progress,
      "input",
      () => this.seek(Number(this.progress.value) / 1e3 * (t.duration || 0))
    ), this.listen(this.volumeSlider, "input", () => {
      t.muted = !1, this.setVolume(this.volumeSlider.value);
    }), this.listen(this.timeline, "pointermove", (e) => this.showPreview(e)), this.listen(this.timeline, "pointerleave", () => {
      this.preview.hidden = !0;
    }), this.listen(this.wrapper, "pointermove", () => this.wake()), this.listen(this.wrapper, "focusin", () => this.wake()), this.listen(this.wrapper, "keydown", (e) => this.handleKey(e)), this.listen(t, "click", (e) => {
      this.touchUntil > Date.now() || (this.wrapper.focus(), e.detail === 1 && (clearTimeout(this.clickTimer), this.clickTimer = setTimeout(
        () => this.togglePlay().catch((i) => this.showError(i)),
        230
      )));
    }), this.listen(t, "dblclick", () => {
      clearTimeout(this.clickTimer), this.toggleFullscreen().catch((e) => this.showError(e));
    }), this.listen(t, "pointerup", (e) => {
      if (e.pointerType !== "touch") return;
      this.touchUntil = Date.now() + 500;
      const i = t.getBoundingClientRect(), s = e.clientX - i.left < i.width / 2 ? -1 : 1;
      this.lastTap && Date.now() - this.lastTap.time < 320 && this.lastTap.side === s ? (this.skip(s * 10), this.lastTap = null) : (this.lastTap = { time: Date.now(), side: s }, this.wake());
    }), this.listen(document, "pointerdown", (e) => {
      !this.settings.contains(e.target) && !this.settingsBtn.contains(e.target) && this.closeSettings();
    }), this.listen(
      document,
      "fullscreenchange",
      () => this.wrapper.classList.toggle("nano-fullscreen", document.fullscreenElement === this.wrapper)
    );
  }
  handleKey(t) {
    if (t.altKey || t.ctrlKey || t.metaKey || t.target.closest('input,textarea,select,[contenteditable="true"]') || t.target.closest("button") && [" ", "Enter"].includes(t.key)) return;
    const e = {
      " ": () => this.togglePlay(),
      k: () => this.togglePlay(),
      ArrowLeft: () => this.skip(-this.options.seekStep),
      ArrowRight: () => this.skip(this.options.seekStep),
      ArrowUp: () => this.setVolume(this.video.volume + 0.05),
      ArrowDown: () => this.setVolume(this.video.volume - 0.05),
      m: () => this.toggleMute(),
      f: () => this.toggleFullscreen(),
      p: () => this.togglePiP(),
      t: () => this.toggleTheater(),
      j: () => this.skip(-10),
      l: () => this.skip(10),
      c: () => this.toggleSubtitles(),
      ",": () => this.frame(-1),
      ".": () => this.frame(1),
      Escape: () => {
        this.closeSettings(), this.settingsBtn.focus();
      }
    }, i = /^\d$/.test(t.key) ? () => this.seek(this.video.duration * Number(t.key) / 10) : e[t.key] || e[t.key.toLowerCase()];
    i && (t.preventDefault(), Promise.resolve().then(i).catch((s) => this.showError(s)), this.wake());
  }
  wake() {
    this.wrapper.classList.remove("is-idle"), clearTimeout(this.hideTimer), this.hideTimer = setTimeout(() => {
      !this.video.paused && this.settings.hidden && !this.controls.contains(document.activeElement) && this.wrapper.classList.add("is-idle");
    }, this.options.autoHide);
  }
  animateProgress() {
    cancelAnimationFrame(this.animationFrame);
    const t = () => {
      if (this.destroyed || this.video.paused) return;
      const e = this.video.duration;
      Number.isFinite(e) && e > 0 && this.progress.style.setProperty(
        "--progress",
        `${this.video.currentTime / e * 100}%`
      ), this.animationFrame = requestAnimationFrame(t);
    };
    this.animationFrame = requestAnimationFrame(t);
  }
  announce(t) {
    clearTimeout(this.feedbackTimer), this.feedback.textContent = t, this.feedback.classList.add("visible"), this.feedbackTimer = setTimeout(() => this.feedback.classList.remove("visible"), 900);
  }
  toggleSettings() {
    this.settings.hidden = !this.settings.hidden, this.settingsBtn.setAttribute("aria-expanded", String(!this.settings.hidden)), this.wake();
  }
  closeSettings() {
    this.settings.hidden = !0, this.settingsBtn.setAttribute("aria-expanded", "false");
  }
  updateTime() {
    const t = Number.isFinite(this.video.duration) ? this.video.duration : 0, e = this.video.currentTime || 0;
    this.progress.disabled = !t, this.progress.value = String(t ? e / t * 1e3 : 0), this.progress.style.setProperty("--progress", `${t ? e / t * 100 : 0}%`), this.progress.setAttribute("aria-valuetext", `${c(e)} of ${c(t)}`), this.timeDisplay.textContent = `${c(e)} / ${t ? c(t) : "–:––"}`, this.buffered.replaceChildren();
    for (let i = 0; t && i < this.video.buffered.length; i++) {
      const s = n("span");
      s.style.left = `${this.video.buffered.start(i) / t * 100}%`, s.style.width = `${(this.video.buffered.end(i) - this.video.buffered.start(i)) / t * 100}%`, this.buffered.append(s);
    }
    this.markers.replaceChildren(
      ...(this.options.chapters || []).map((i) => {
        const s = n("span");
        return s.style.left = `${t ? i.time / t * 100 : 0}%`, s.title = i.title, s;
      })
    );
  }
  showPreview(t) {
    if (!Number.isFinite(this.video.duration)) return;
    const e = this.timeline.getBoundingClientRect(), i = d((t.clientX - e.left) / e.width, 0, 1), s = i * this.video.duration;
    this.preview.hidden = !1, this.preview.style.left = `${d(i * 100, 15, 85)}%`;
    const r = [...this.options.chapters || []].reverse().find((a) => a.time <= s);
    this.previewTime.textContent = `${c(s)}${r ? ` · ${r.title}` : ""}`;
    const l = this.thumbnails?.find((a) => a.start <= s && a.end > s);
    if (this.previewImage.hidden = !l, l) {
      this.previewImage.style.backgroundImage = `url(${JSON.stringify(u(l.src))})`;
      const a = l.xywh;
      this.previewImage.style.width = `${a?.[2] || 160}px`, this.previewImage.style.height = `${a?.[3] || 90}px`, this.previewImage.style.backgroundPosition = a ? `-${a[0]}px -${a[1]}px` : "center", this.previewImage.style.backgroundSize = a ? "auto" : "cover";
    }
  }
  async loadThumbnails(t) {
    if (this.thumbnailAbort?.abort(), this.thumbnails = [], Array.isArray(t)) {
      this.thumbnails = t;
      return;
    }
    if (!t) return;
    const e = new AbortController();
    this.thumbnailAbort = e;
    try {
      const i = u(t), s = await fetch(i, { signal: e.signal });
      if (!s.ok) throw new Error("Thumbnail VTT could not be loaded");
      const r = await s.text();
      e.signal.aborted || (this.thumbnails = y(r, i));
    } catch (i) {
      i.name !== "AbortError" && this.emit("warning", i);
    }
  }
  updateOptions(t = {}) {
    t = Object.fromEntries(
      Object.entries(t).map(([s, r]) => [
        s,
        r === void 0 ? b[s] : r
      ])
    );
    const e = this.options;
    this.options = { ...e, ...t };
    const i = this.options;
    if (this.wrapper.dataset.theme = i.theme, this.title.textContent = i.name || "", this.controls.hidden = i.controls === !1, this.bigPlay.hidden = i.controls === !1, this.video.autoplay = !!i.autoplay, this.video.loop = !!i.loop, this.loopInput.checked = !!i.loop, this.video.poster = u(i.poster || ""), "muted" in t && (this.video.muted = !!i.muted), "volume" in t) {
      let s = i.volume;
      if (i.persistVolume && !this.initialized)
        try {
          const r = localStorage.getItem("nanoplayer-volume");
          r !== null && (s = Number(r));
        } catch {
        }
      this.setVolume(s);
    }
    if ("playbackRate" in t && this.setPlaybackRate(i.playbackRate), this.fillSelect(
      this.speedSelect,
      i.playbackRates.map((s) => [s, `${s}×`])
    ), this.speedSelect.value = String(this.video.playbackRate), this.fillSelect(
      this.qualitySelect,
      (i.sources || []).map((s, r) => [r, s.label || `${r + 1}`])
    ), this.qualitySelect.parentElement.hidden = !i.sources?.length, this.fillSelect(
      this.chapterSelect,
      (i.chapters || []).map((s) => [s.time, s.title])
    ), this.chapterSelect.parentElement.hidden = !i.chapters?.length, this.skipSelect.value = String(i.seekStep), ("tracks" in t || !this.initialized) && this.setTracks(i.tracks || []), "thumbnails" in t && this.loadThumbnails(i.thumbnails), "src" in t && (t.src !== e.src || !this.initialized) || "sources" in t && t.sources !== e.sources || !this.initialized) {
      const s = i.src || i.sources?.[0] || i.playlist?.[0];
      s && this.setSource(s);
    }
    if ("plugins" in t && this.initialized) {
      for (const s of this.plugins.keys()) (i.plugins || []).includes(s) || this.removePlugin(s);
      for (const s of i.plugins || []) this.use(s);
    }
    this.initialized = !0, this.updateTime();
  }
  setTracks(t) {
    this.video.querySelectorAll("track").forEach((e) => e.remove()), t.forEach((e) => {
      const i = n("track");
      Object.assign(i, {
        kind: "subtitles",
        label: e.label,
        srclang: e.srclang,
        src: u(e.src),
        default: !!e.default
      }), this.video.append(i);
    }), this.fillSelect(this.captionSelect, [[-1, "Off"], ...t.map((e, i) => [i, e.label])]), this.captionSelect.value = String(t.findIndex((e) => e.default)), this.captionBtn.hidden = !t.length, this.captionSelect.parentElement.hidden = !t.length;
  }
  setSubtitle(t) {
    Array.from(this.video.textTracks).forEach((e, i) => {
      e.mode = i === t ? "showing" : "disabled";
    }), this.captionSelect.value = String(t), this.emit("subtitlechange", t);
  }
  toggleSubtitles() {
    this.setSubtitle(Array.from(this.video.textTracks).some((t) => t.mode === "showing") ? -1 : 0);
  }
  refreshAudio() {
    const t = this.hls?.audioTracks || Array.from(this.video.audioTracks || []);
    this.fillSelect(
      this.audioSelect,
      t.map((e, i) => [i, e.name || e.label || e.language || `Track ${i + 1}`])
    ), this.audioSelect.parentElement.hidden = t.length < 2;
  }
  setAudioTrack(t) {
    this.hls ? this.hls.audioTrack = t : Array.from(this.video.audioTracks || []).forEach((e, i) => {
      e.enabled = i === t;
    }), this.audioSelect.value = String(t);
  }
  setSource(t, { preserveTime: e = !1 } = {}) {
    const i = typeof t == "string" ? { src: t } : t, s = u(i.src), r = !this.video.paused, l = e ? this.video.currentTime : 0, a = ++this.sourceId;
    this.sourceCleanup?.(), this.hls?.destroy(), this.hls = null, this.source = i, this.errorBox.hidden = !0, this.wrapper.classList.remove("has-error", "is-loading"), i.poster !== void 0 && (this.video.poster = u(i.poster)), i.tracks && this.setTracks(i.tracks);
    const p = () => {
      a === this.sourceId && (l && this.seek(l), (r || this.options.autoplay) && this.play().catch((o) => {
        o.name !== "NotAllowedError" && a === this.sourceId && this.showError(o);
      }));
    };
    if (this.video.addEventListener("loadedmetadata", p, { once: !0 }), this.sourceCleanup = () => this.video.removeEventListener("loadedmetadata", p), (/\.m3u8(?:$|[?#])/i.test(s) || /mpegurl/i.test(i.type || "")) && !this.video.canPlayType("application/vnd.apple.mpegurl")) {
      const o = this.options.hls;
      if (!o?.isSupported()) {
        this.showError(new Error("HLS is unavailable. Supply hls.js through the hls option."));
        return;
      }
      this.video.removeAttribute("src"), this.video.load(), this.hls = new o(), this.hls.attachMedia(this.video), this.hls.loadSource(s), this.hls.on(o.Events.ERROR, (w, f) => {
        f.fatal && a === this.sourceId && this.showError(new Error(f.details || "HLS playback failed"));
      }), this.hls.on(o.Events.MANIFEST_PARSED, () => {
        a === this.sourceId && this.refreshAudio();
      });
    } else
      this.video.src = s, this.video.load();
    this.emit("sourcechange", i);
  }
  setQuality(t) {
    const e = this.options.sources?.[t];
    e && (this.setSource(e, { preserveTime: !0 }), this.qualitySelect.value = String(t), this.emit("qualitychange", e));
  }
  async play() {
    this.destroyed || await this.video.play();
  }
  pause() {
    this.destroyed || this.video.pause();
  }
  async togglePlay() {
    this.video.paused ? await this.play() : this.pause();
  }
  seek(t) {
    Number.isFinite(Number(t)) && (this.video.currentTime = d(
      t,
      0,
      Number.isFinite(this.video.duration) ? this.video.duration : Number.MAX_SAFE_INTEGER
    ));
  }
  skip(t) {
    this.seek(this.video.currentTime + t), this.announce(`${t > 0 ? "+" : ""}${t}s`);
  }
  frame(t = 1) {
    this.video.paused && this.seek(this.video.currentTime + t / (this.options.frameRate || 30));
  }
  setVolume(t) {
    this.video.volume = d(t, 0, 1);
  }
  setPlaybackRate(t) {
    this.video.defaultPlaybackRate = d(t, 0.25, 4), this.video.playbackRate = this.video.defaultPlaybackRate;
  }
  toggleMute() {
    this.video.muted = !this.video.muted;
  }
  async restart() {
    this.seek(0), await this.play();
  }
  async retry() {
    this.setSource(this.source), await this.play();
  }
  next() {
    const t = this.options.playlist?.[this.playlistIndex + 1];
    return t ? (this.playlistIndex++, this.setSource(t), this.play().catch((e) => this.showError(e)), !0) : !1;
  }
  async enterFullscreen() {
    this.wrapper.requestFullscreen ? await this.wrapper.requestFullscreen() : this.video.webkitEnterFullscreen?.();
  }
  async exitFullscreen() {
    document.fullscreenElement === this.wrapper ? await document.exitFullscreen() : this.video.webkitExitFullscreen?.();
  }
  async toggleFullscreen() {
    document.fullscreenElement === this.wrapper || this.video.webkitDisplayingFullscreen ? await this.exitFullscreen() : await this.enterFullscreen();
  }
  async togglePiP() {
    document.pictureInPictureElement === this.video ? await document.exitPictureInPicture() : this.pipBtn.hidden || await this.video.requestPictureInPicture();
  }
  toggleTheater() {
    const t = this.wrapper.classList.toggle("nano-theater");
    return this.emit("theaterchange", t), t;
  }
  formatTime(t) {
    return c(t);
  }
  on(t, e) {
    return this.events.has(t) || this.events.set(t, /* @__PURE__ */ new Set()), this.events.get(t).add(e), this;
  }
  off(t, e) {
    return this.events.get(t)?.delete(e), this;
  }
  emit(t, e) {
    for (const i of this.events.get(t) || []) i(e);
  }
  showError(t) {
    this.destroyed || (this.errorText.textContent = t.message || String(t), this.errorBox.hidden = !1, this.wrapper.classList.add("has-error"), this.wrapper.classList.remove("is-loading"), this.emit("error", t));
  }
  use(t) {
    if (!this.plugins.has(t)) {
      const e = typeof t == "function" ? t(this) : t.setup(this);
      this.plugins.set(t, e);
    }
    return this;
  }
  removePlugin(t) {
    const e = this.plugins.get(t);
    return this.plugins.delete(t), typeof e == "function" && e(), this;
  }
  destroy() {
    if (!this.destroyed) {
      this.destroyed = !0, clearTimeout(this.hideTimer), clearTimeout(this.feedbackTimer), clearTimeout(this.clickTimer), cancelAnimationFrame(this.animationFrame), this.thumbnailAbort?.abort(), this.sourceCleanup?.(), this.listeners.splice(0).forEach((t) => t());
      for (const t of this.plugins.keys())
        try {
          this.removePlugin(t);
        } catch {
        }
      this.hls?.destroy(), this.hls = null, document.pictureInPictureElement === this.video && document.exitPictureInPicture().catch(() => {
      }), document.fullscreenElement === this.wrapper && document.exitFullscreen().catch(() => {
      }), this.video.pause(), this.video.removeAttribute("src"), this.video.querySelectorAll("track").forEach((t) => t.remove()), this.video.load(), this.wrapper.remove(), this.events.clear();
    }
  }
}
export {
  k as default
};
