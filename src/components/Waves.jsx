import { useEffect, useRef } from 'react'

export default function Waves({ running }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const palette = getComputedStyle(canvas)
    const color = name => palette.getPropertyValue('--' + name).trim()
    const overlay = color('strand-overlay')
    let frame, lastDraw = 0, phase = 0;
    let width, height, strands, haze;

    function fitCanvas() {
      if (!ctx) return;
      const density = Math.min(devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
      haze = ctx.createLinearGradient(0, height * .57, 0, height);
      haze.addColorStop(0, color('haze-top'));
      haze.addColorStop(.75, color('haze-middle'));
      haze.addColorStop(1, color('haze-end'));
      strands = ctx.createLinearGradient(0, 0, width, 0);
      strands.addColorStop(0, color('strand-start'));
      strands.addColorStop(.38, color('strand-middle'));
      strands.addColorStop(.7, color('strand-light'));
      strands.addColorStop(1, color('strand-end'));
      drawWaves();
    }

    function drawWaves() {
      if (!ctx) return;
      const swell = Math.sin(phase) * .026;
      const lean = Math.cos(phase * .84) * .06;
      const compact = width <= 820;
      const y = fraction => height * (compact ? .35 + fraction * .65 : fraction);
      ctx.clearRect(0, 0, width, height);

      for (let band = 0; band < 2; band++) {
        const lines = compact ? 15 : 25;
        for (let i = 0; i <= lines; i++) {
          const t = i / lines;
          ctx.beginPath();
          if (band === 0) {
            ctx.moveTo(0, y(.78 + t * .14 + swell));
            ctx.bezierCurveTo(width * .2, y(.79 - t * .13), width * .29, y(1.03 - t * .16), width * .55, y(.87 + swell));
            ctx.bezierCurveTo(width * (.7 + lean), y(.77 + t * .18), width * .83, y(.76 - t * .21), width, y(.51 + t * .25 - swell));
          } else {
            ctx.moveTo(0, y(.89 - t * .09));
            ctx.bezierCurveTo(width * .22, y(.79 + t * .13 - swell), width * (.34 - lean), y(.82 + t * .13), width * .54, y(.88 - swell));
            ctx.bezierCurveTo(width * .74, y(.94 - t * .22), width * .86, y(.60 + t * .26 + swell), width, y(.71 - t * .17));
          }
          ctx.strokeStyle = band ? overlay : strands;
          ctx.lineWidth = band ? .87 : .7;
          ctx.stroke();
          if (i === 0) {
            ctx.lineTo(width, height);
            ctx.lineTo(0, height);
            ctx.closePath();
            ctx.fillStyle = haze;
            ctx.fill();
          }
        }
      }
    }
    function animate(now) {
      if (now - lastDraw >= 40) {
        phase += Math.min(now - lastDraw, 85) / 2300;
        lastDraw = now;
        drawWaves();
      }
      frame = requestAnimationFrame(animate);
    }

    fitCanvas()
    const observer = new ResizeObserver(fitCanvas)
    observer.observe(canvas)
    if (running) frame = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [running])
  return <canvas ref={ref} className="waves" aria-hidden="true" />
}
