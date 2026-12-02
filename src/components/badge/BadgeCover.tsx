import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../i18n';
import type { BadgeState } from './badgeScene';
import { attachCoverResistance } from './coverResistance';

// The home page's cover: one full screen with the ID badge hanging over the
// name. Two ways down to the site: scroll, or pull the badge down like a
// slingshot and let go. Scroll back up and the badge is still swinging. The 3D
// downloads once the cover is on screen and is built in the next idle moment, so it
// never holds up the first paint; until then (or without WebGL) the cover is just type.
export function BadgeCover() {
  const { t } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coverRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const bandRef = useRef<ReturnType<typeof attachCoverResistance>>();
  const sceneRef = useRef<{ demoPull(): boolean; setTilt(rad: number): void; dispose(): void }>();
  const touchRef = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<BadgeState>('loading');

  useEffect(() => {
    const cover = coverRef.current;
    if (!cover) return;
    // the cover's edge includes its tail (phones only; see .badge-cover-tail)
    const tail = cover.nextElementSibling as HTMLElement | null;
    const band = attachCoverResistance({
      get offsetTop() {
        return cover.offsetTop;
      },
      get offsetHeight() {
        return cover.offsetHeight + (tail?.offsetHeight ?? 0);
      },
    });
    bandRef.current = band;

    // First-timers don't know the badge can be pulled. If the cover sits
    // untouched for a moment, an invisible hand tugs the badge down once and
    // lets go; any scroll, touch, click or key before then cancels it.
    let shown = false;
    let timer: number | undefined;
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const next = (ms: number) => {
      if (calm || shown) return;
      timer = window.setTimeout(() => {
        if (window.scrollY < 2 && !document.hidden && sceneRef.current?.demoPull()) shown = true;
        else next(1000); // the 3D isn't up yet, or the tab is hidden: try again shortly
      }, ms);
    };
    const stop = () => {
      shown = true;
      window.clearTimeout(timer);
    };
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    events.forEach((n) => window.addEventListener(n, stop, { once: true, passive: true }));
    next(2500);

    // the phone's sidebar tab waits until the site itself is on screen
    const io =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(([e]) => document.body.classList.toggle('on-cover', e.intersectionRatio > 0.35), {
            threshold: [0, 0.35, 1],
          })
        : undefined;
    io?.observe(cover);

    // Desktop: the cover is edge to edge, the site is a centred column. So the
    // sidebar arrives from the screen's left edge and slides into its place as
    // the site rises into view, tied to the scroll (and so to the band's glide).
    const sidebar = document.querySelector<HTMLElement>('.sidebar');
    const wide = window.matchMedia?.('(min-width: 769px)');
    const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

    // The big name and the site's heading are the same words. On the way down
    // the name shrinks and flies into the heading's place, each word to its own
    // (on phones the two lines become one), and the heading takes over as it
    // lands: a crossfade, as the name is regular and the heading bold. Back up,
    // it runs in reverse. Tied to the scroll, like the sidebar.
    const name = nameRef.current;
    const words = name ? [...name.querySelectorAll('span')] : [];
    // Everything the flight needs is measured once, at take-off (and again if
    // the name is refitted mid-flight): each frame is then arithmetic on the
    // scroll and a transform, with no layout read, so it keeps up with the glide.
    type Flight = {
      h1: HTMLElement;
      sub: HTMLElement | null; // the "last updated" line
      size: string;
      vw: number;
      end: number; // the heading's size over the name's
      at: { x: number; y: number }[]; // the words' centres at rest, page coordinates
      to: { x: number; y: number }[]; // the heading's words' centres, page coordinates
      box: { x: number; y: number; w: number; h: number }[]; // each word's box in the fixed name
    };
    let flight: Flight | null = null;
    const h1Of = () => document.querySelector<HTMLElement>('.hero-playful');
    const ground = () => {
      flight = null;
      name?.classList.remove('is-flying');
      if (name) name.style.opacity = '';
      words.forEach((w) => (w.style.transform = ''));
      const h1 = h1Of();
      if (h1) h1.style.opacity = '';
      const sub = h1?.nextElementSibling as HTMLElement | null | undefined;
      if (sub) sub.style.opacity = '';
    };
    const takeOff = (): Flight | null => {
      const h1 = h1Of();
      const letters = h1 ? [...h1.querySelectorAll<HTMLElement>('.hl')] : [];
      if (!name || !h1 || letters.length < 9) return null;
      ground();
      const sy = window.scrollY;
      const centre = (l: DOMRect, r: DOMRect) => ({ x: (l.left + r.right) / 2, y: (l.top + l.bottom) / 2 + sy });
      const at = words.map((w) => {
        const r = w.getBoundingClientRect();
        return centre(r, r);
      });
      // "Henry" lands on the heading's first five letters, "Kim" on letters 7–9
      // (in Korean the heading goes on: "Henry Kim | 김연준")
      const to = [
        [0, 4],
        [6, 8],
      ].map(([a, b]) => centre(letters[a].getBoundingClientRect(), letters[b].getBoundingClientRect()));
      name.classList.add('is-flying');
      // the screen's corner (the page's scrollbar gutters move it off 0,0)
      const corner = name.getBoundingClientRect();
      return {
        h1,
        sub: h1.nextElementSibling as HTMLElement | null,
        size: name.style.fontSize,
        vw: window.innerWidth,
        end: parseFloat(getComputedStyle(h1).fontSize) / parseFloat(getComputedStyle(name).fontSize),
        at,
        to,
        box: words.map((w) => ({ x: corner.left + w.offsetLeft, y: corner.top + w.offsetTop, w: w.offsetWidth, h: w.offsetHeight })),
      };
    };
    const fly = (t: number) => {
      if (!name || calm || t <= 0 || t >= 1) {
        if (flight || name?.classList.contains('is-flying')) ground();
        return;
      }
      if (!flight || flight.size !== name.style.fontSize || flight.vw !== window.innerWidth) flight = takeOff();
      if (!flight) return;
      const { end, at, to, box } = flight;
      // it lands a little before the scroll ends, and then the weight changes in place
      const scale = end ** smooth(t / 0.85); // shrinks evenly, like a zoom
      // and the words travel as far as they have shrunk, so they keep together
      const e = (1 - scale) / (1 - end);
      // "Henry" flies; "Kim" keeps to it, at its place relative to "Henry" at
      // the name's size. On phones, where "Kim" starts on the line below, it
      // slides out sideways first and only then rises beside "Henry" (so it
      // never crosses it).
      const sy = window.scrollY;
      const ax = at[0].x + (to[0].x - at[0].x) * e;
      const ay = at[0].y + (to[0].y - at[0].y) * e - sy;
      const ex = 1 - (1 - e) ** 2;
      const ey = e ** 4;
      words.forEach((w, i) => {
        const x = ax + (at[i].x - at[0].x + ((to[i].x - to[0].x) / end - (at[i].x - at[0].x)) * ex) * scale;
        const y = ay + (at[i].y - at[0].y + ((to[i].y - to[0].y) / end - (at[i].y - at[0].y)) * ey) * scale;
        const b = box[i];
        w.style.transform = `translate(${x - b.x - b.w / 2}px, ${y - b.y - b.h / 2}px) scale(${scale})`;
      });
      const k = smooth((t - 0.85) / 0.15);
      name.style.opacity = String(1 - k);
      flight.h1.style.opacity = String(k);
      if (flight.sub) flight.sub.style.opacity = String(k);
    };

    let frame = 0;
    const place = () => {
      frame = 0;
      const vh = window.innerHeight;
      const t = Math.min(1, Math.max(0, (window.scrollY - (cover.offsetHeight + (tail?.offsetHeight ?? 0) - vh)) / vh));
      // offsetLeft ignores the transform, so it is always the sidebar's home (read
      // before anything is written, so the frame lays out once)
      const home = sidebar?.offsetLeft ?? 0;
      fly(t);
      if (!sidebar) return;
      if (!wide?.matches) {
        sidebar.style.transform = sidebar.style.opacity = sidebar.style.filter = sidebar.style.transition = '';
        return;
      }
      const eased = smooth(t); // lingers at the edge, then slides, then settles
      sidebar.style.transform = eased < 1 ? `translateX(${-home * (1 - eased)}px)` : '';
      // and comes into focus on the way: faint and soft at the edge, solid a
      // little before it lands
      const f = Math.min(1, t / 0.85);
      const focus = f * f * (3 - 2 * f);
      sidebar.style.opacity = focus < 1 ? String(0.12 + 0.88 * focus) : '';
      // the essay page's reading-focus fade (a 450ms opacity transition) would
      // lag the scroll, so it is off while the scroll drives the sidebar
      sidebar.style.transition = focus < 1 ? 'none' : '';
      sidebar.style.filter = focus < 1 ? `blur(${(4 * (1 - focus)).toFixed(2)}px)` : '';
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };
    place();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      stop();
      events.forEach((n) => window.removeEventListener(n, stop));
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      ground();
      if (sidebar)
        sidebar.style.transform = sidebar.style.opacity = sidebar.style.filter = sidebar.style.transition = '';
      io?.disconnect();
      document.body.classList.remove('on-cover');
      band.dispose();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let scene: { dispose(): void } | undefined;
    const idle = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 1));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    let handle: number | undefined;
    // download right away, alongside the rest of the page; build in the next idle moment
    const start = () =>
      import('./badgeScene')
        .then((mod) => new Promise<typeof mod>((done) => (handle = idle(() => done(mod), { timeout: 300 }))))
        .then(({ createBadgeScene }) =>
          cancelled || !canvasRef.current
            ? undefined
            : createBadgeScene(
                canvasRef.current,
                (s) => {
                  setState(s);
                  // a drag on the badge (a finger, on a phone) moves the badge, not the page
                  bandRef.current?.hold(s === 'dragging');
                },
                // pulled down and let go: a beat for the badge to fly up, then down we go
                () => window.setTimeout(() => bandRef.current?.toSite(), 120),
                // the demonstration's fingertip: follow it; its CSS animation does the
                // landing, the press and the lift-off on the demo's own clock
                (at) => {
                  const touch = touchRef.current;
                  const canvas = canvasRef.current;
                  if (!touch || !canvas || !at) return;
                  touch.style.transform = `translate(${canvas.offsetLeft + at.x}px, ${canvas.offsetTop + at.y}px)`;
                  if (!touch.classList.contains('is-on')) touch.classList.add('is-on');
                },
                // phones: the badge sits between the copy and the big name
                () => {
                  const canvas = canvasRef.current;
                  const edu = coverRef.current?.querySelector('.badge-cover-edu');
                  const name = nameRef.current;
                  if (!canvas || !edu || !name) return null;
                  const c = canvas.getBoundingClientRect();
                  const copy = edu.getBoundingClientRect().bottom - c.top;
                  return {
                    top: copy + 24,
                    bottom: name.getBoundingClientRect().top - c.top - 10,
                  };
                },
              ),
        )
        .then((s) => {
          if (cancelled) s?.dispose();
          else scene = sceneRef.current = s;
        })
        .catch((e) => {
          if (!cancelled) setState('error');
          console.error('Badge could not start:', e);
        });
    // Built only once the cover is actually on screen: coming back to Home lands
    // below it, and building the scene there would just stall the page you're reading.
    const cover = coverRef.current;
    const io =
      cover && typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(
            ([e]) => {
              // landing exactly below the cover still counts as "touching" (ratio 0)
              if (e.intersectionRatio <= 0) return;
              io?.disconnect();
              start();
            },
            { threshold: 0.01 },
          )
        : undefined;
    if (io && cover) io.observe(cover);
    else start();
    return () => {
      cancelled = true;
      io?.disconnect();
      if (handle !== undefined) cancelIdle(handle);
      scene?.dispose();
    };
  }, []);

  // Phones: tilt the phone and the badge swings to the real down. iOS only lets
  // a page read the gyroscope after a tap and the reader's yes, so the first
  // touch on the cover asks; Android just listens. Portrait only.
  useEffect(() => {
    const cover = coverRef.current;
    if (!cover || !window.matchMedia?.('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null) return;
      // half the real roll: the full angle would throw the badge off the screen.
      // Turned sideways it hangs straight again, or the lean caught mid-turn
      // (before the screen's angle flips) would stay.
      const portrait = (screen.orientation?.angle ?? 0) === 0;
      sceneRef.current?.setTilt(portrait ? ((e.gamma * Math.PI) / 180) * 0.5 : 0);
    };
    const listen = () => window.addEventListener('deviceorientation', onTilt);
    type Asks = { requestPermission?: () => Promise<'granted' | 'denied'> };
    const DOE = window.DeviceOrientationEvent as unknown as Asks | undefined;
    // the first tap (a touch ending, or the click a tap becomes) asks once
    const onFirstTouch = () => {
      cover.removeEventListener('touchend', onFirstTouch);
      cover.removeEventListener('click', onFirstTouch);
      DOE?.requestPermission?.()
        .then((r) => r === 'granted' && listen())
        .catch(() => {});
    };
    if (typeof DOE?.requestPermission === 'function') {
      cover.addEventListener('touchend', onFirstTouch);
      cover.addEventListener('click', onFirstTouch);
    } else listen();
    return () => {
      cover.removeEventListener('touchend', onFirstTouch);
      cover.removeEventListener('click', onFirstTouch);
      window.removeEventListener('deviceorientation', onTilt);
    };
  }, []);

  // The big name is sized by measuring it, not by a vw guess: browsers draw the
  // same font at different widths (Safari ran "Kim" off the screen), and the web
  // font can arrive late. Desktop: one line spanning the screen. Phones: two
  // stacked lines, the longer one 88% of the width.
  useEffect(() => {
    const cover = coverRef.current;
    const name = nameRef.current;
    if (!cover || !name) return;
    const fit = () => {
      name.style.fontSize = '';
      const lines = [...name.querySelectorAll('span')];
      // layout widths: a flying name's transforms don't count
      const width = (nodes: HTMLElement[]) => nodes[nodes.length - 1].offsetLeft + nodes[nodes.length - 1].offsetWidth - nodes[0].offsetLeft;
      const stacked = getComputedStyle(lines[0]).display === 'block';
      const now = stacked ? Math.max(...lines.map((l) => width([l]))) : width(lines);
      const target = cover.clientWidth * (stacked ? 0.88 : 1.018); // desktop: bleeds 2.3vw off the left, ends just inside the right
      if (!now || !target) return;
      name.style.fontSize = `${(parseFloat(getComputedStyle(name).fontSize) * target) / now}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(fit) : undefined;
    ro?.observe(cover);
    return () => ro?.disconnect();
  }, []);

  const toSite = () => bandRef.current?.toSite();

  return (
    <>
      <section ref={coverRef} className="badge-cover" aria-label={t('Introduction')}>
        <p className="badge-cover-intro">
          {t('I combine technology, design,')} <br />
          {t('and systems thinking.')}{' '}
          <button type="button" className="badge-cover-more" onClick={toSite}>
            [{t('more')}]
          </button>
        </p>
        <p className="badge-cover-edu">
          {t('Currently studying Electrical &')} <br />
          {t('Computer Engineering @ U of T')}
        </p>
        {/* decorative: the page's real heading is the "Henry Kim" just below the cover */}
        <p ref={nameRef} className="badge-cover-name" aria-hidden="true">
          <span>Henry</span> <span>Kim</span>
        </p>
        <span ref={touchRef} className="badge-cover-touch" aria-hidden="true">
          <span />
        </span>
        <canvas
          ref={canvasRef}
          className="badge-cover-canvas"
          data-state={state}
          aria-label={t("Henry Kim's ID badge. Drag it to swing it; pull it down and let go to enter the site.")}
        />
      </section>
      {/* phones: Safari draws the page on down behind its floating toolbar, below
        even 100lvh; this strip of cover colour fills that so the site doesn't
        show through. It counts as part of the cover for scrolling. */}
      <div className="badge-cover-tail" aria-hidden="true" />
    </>
  );
}
