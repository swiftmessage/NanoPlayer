import { forwardRef as f, createElement as h, useRef as o, useEffect as s } from "react";
import g from "nanoplayer";
const i = {
  onPlay: "play",
  onPause: "pause",
  onEnded: "ended",
  onTimeUpdate: "timeupdate",
  onError: "error",
  onVolumeChange: "volumechange",
  onRateChange: "ratechange",
  onSourceChange: "sourcechange",
  onTheaterChange: "theaterchange"
};
function N(n = {}, e) {
  const u = o(null), t = o(null), a = o(n);
  a.current = n, s(() => {
    const c = new g(u.current, a.current);
    t.current = c;
    for (const [r, y] of Object.entries(i))
      c.on(y, (m) => a.current[r]?.(m));
    return a.current.onReady?.(c), () => {
      c.destroy(), t.current = null;
    };
  }, []), s(() => (typeof e == "function" ? e(t.current) : e && (e.current = t.current), () => {
    typeof e == "function" ? e(null) : e && (e.current = null);
  }), [e]);
  const l = o(n);
  return s(() => {
    const c = {};
    for (const r of /* @__PURE__ */ new Set([...Object.keys(l.current), ...Object.keys(n)]))
      n[r] !== l.current[r] && !(r in i) && !["onReady", "className", "style", "id"].includes(r) && (c[r] = n[r]);
    Object.keys(c).length && t.current?.updateOptions(c), l.current = n;
  }), { containerRef: u, playerRef: t };
}
const O = f(function(e, u) {
  const { containerRef: t } = N(e, u);
  return h("div", {
    ref: t,
    className: e.className,
    style: e.style,
    id: e.id
  });
});
export {
  O as NanoPlayer,
  O as default,
  N as useNanoPlayer
};
