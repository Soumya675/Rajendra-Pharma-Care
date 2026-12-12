import React, { useEffect, useRef } from 'react';

const DNA_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261201_153246_e82ad014-d624-4cfb-8c32-fa968f07f47f.mp4';

const DNA_POSTER_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fadf7bc8c-e291-4faa-93f6-582944da24ee.png&w=1920&q=85';

export const AnimatedHealthBackdrop: React.FC = () => {
  const vid1Ref = useRef<HTMLVideoElement | null>(null);
  const vid2Ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = vid1Ref.current;
    const vid2 = vid2Ref.current;
    if (!vid || !vid2) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let rafId = 0;
    let cancelled = false;

    const onLoadedData = () => {
      vid.classList.add('opacity-100');
      vid.classList.remove('opacity-0');
    };

    if (vid.readyState >= 2) {
      onLoadedData();
    } else {
      vid.addEventListener('loadeddata', onLoadedData, { once: true });
    }

    const FADE = 1.2;
    let cur = vid;
    let nxt = vid2;
    let busy = false;

    const tick = () => {
      if (cancelled) return;
      if (!busy && cur.duration && isFinite(cur.duration) && cur.currentTime >= cur.duration - FADE) {
        busy = true;
        nxt.getAnimations().forEach((a) => a.cancel());
        nxt.style.transition = 'none';
        nxt.style.opacity = '0';
        nxt.currentTime = 0;
        nxt.style.zIndex = '2';
        cur.style.zIndex = '1';

        nxt
          .play()
          .then(() => {
            if (cancelled) return;
            const fadeAnim = nxt.animate([{ opacity: 0 }, { opacity: 1 }], {
              duration: 1200,
              easing: 'ease-in-out',
              fill: 'forwards',
            });
            fadeAnim.onfinish = () => {
              nxt.style.opacity = '1';
              fadeAnim.cancel();
              cur.pause();
              const tmp = cur;
              cur = nxt;
              nxt = tmp;
              busy = false;
            };
          })
          .catch(() => {
            busy = false;
          });
      }
      rafId = requestAnimationFrame(tick);
    };

    vid
      .play()
      .then(() => {
        if (!cancelled) {
          rafId = requestAnimationFrame(tick);
        }
      })
      .catch(() => {
        // Fallback smoothly to frame-0 poster plate if autoplay is blocked
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      vid.removeEventListener('loadeddata', onLoadedData);
      vid.pause();
      vid2.pause();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#150a05]"
      aria-hidden="true"
    >
      {/* Frame-0 Poster Plate + Crossfading 3D Cracking DNA Helix Videos */}
      <div
        className="absolute inset-0 bg-[#150a05] bg-cover bg-center"
        style={{ backgroundImage: `url("${DNA_POSTER_URL}")` }}
      >
        <video
          ref={vid1Ref}
          src={DNA_VIDEO_URL}
          crossOrigin="anonymous"
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-[88%_center] md:object-center opacity-0 transition-opacity duration-300"
        />
        <video
          ref={vid2Ref}
          src={DNA_VIDEO_URL}
          crossOrigin="anonymous"
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-[88%_center] md:object-center opacity-0"
          style={{ transition: 'none' }}
        />
      </div>

      {/* Subtle readability scrim preserving glowing ember & pearl helix depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(21,10,5,0.48) 0%, rgba(21,10,5,0.34) 45%, rgba(21,10,5,0.68) 100%)',
        }}
      />
    </div>
  );
};
