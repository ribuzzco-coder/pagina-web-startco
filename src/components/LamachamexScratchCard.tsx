"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

type Props = { prize: string };

export default function LamachamexScratchCard({ prize }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || revealed) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const bounds = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(bounds.width * ratio));
    canvas.height = Math.max(1, Math.floor(bounds.height * ratio));

    const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#f4c500");
    gradient.addColorStop(0.5, "#e99d00");
    gradient.addColorStop(1, "#f3c500");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.save();
    context.translate(-canvas.height * 0.2, 0);
    context.rotate(-0.42);
    context.strokeStyle = "rgba(25, 20, 15, 0.16)";
    context.lineWidth = Math.max(2, ratio * 2);
    for (let x = -canvas.height; x < canvas.width + canvas.height; x += 24 * ratio) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x, canvas.height * 1.8);
      context.stroke();
    }
    context.restore();
    context.fillStyle = "#19150f";
    context.font = `900 ${Math.max(15, 20 * ratio)}px Arial, sans-serif`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("RASPA AQUÍ", canvas.width / 2, canvas.height / 2);
  }, [revealed]);

  function erase(event: ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const bounds = canvas.getBoundingClientRect();
    const scaleX = canvas.width / bounds.width;
    const scaleY = canvas.height / bounds.height;
    const x = (event.clientX - bounds.left) * scaleX;
    const y = (event.clientY - bounds.top) * scaleY;
    context.globalCompositeOperation = "destination-out";
    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = Math.max(34, bounds.width * 0.13) * scaleX;
    context.lineTo(x, y);
    context.stroke();
    context.beginPath();
    context.moveTo(x, y);
  }

  function start(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (revealed) return;
    drawing.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    const context = canvasRef.current?.getContext("2d");
    if (context) {
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - bounds.left) * (event.currentTarget.width / bounds.width);
      const y = (event.clientY - bounds.top) * (event.currentTarget.height / bounds.height);
      context.beginPath();
      context.moveTo(x, y);
      erase(event);
    }
  }

  function finish() {
    drawing.current = false;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || revealed) return;
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const stride = 4 * 12;
    for (let index = 3; index < pixels.length; index += stride) {
      if (pixels[index] === 0) cleared += 1;
    }
    if (cleared / (pixels.length / stride) >= 0.34) setRevealed(true);
    context.beginPath();
  }

  function revealByButton() {
    if (revealed) return;
    setRevealed(true);
  }

  return (
    <div className="mt-5">
      <div className="relative aspect-[5/3] overflow-hidden border-2 border-[#17140f] bg-[#fff7e2] shadow-[5px_5px_0_#17140f]">
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <span className="text-xs font-black uppercase tracking-[.18em] text-[#e32524]">Tu muestra sorpresa</span>
          <strong className="mt-3 max-w-xs text-xl font-black uppercase leading-tight text-[#17140f]">{prize}</strong>
          <span className="mt-3 max-w-xs text-xs leading-5 text-[#17140f]/70">Muestra promocional propuesta; entrega sujeta a aprobación e inventario de la marca.</span>
        </div>
        {!revealed && (
          <canvas
            ref={canvasRef}
            aria-label="Raspa la tarjeta para descubrir la muestra"
            className="absolute inset-0 h-full w-full touch-none"
            style={{ touchAction: "none" }}
            onPointerDown={start}
            onPointerMove={(event) => { if (drawing.current) erase(event); }}
            onPointerUp={finish}
            onPointerCancel={finish}
            onLostPointerCapture={finish}
          />
        )}
      </div>
      {!revealed && <button type="button" onClick={revealByButton} className="mt-4 min-h-11 w-full border-2 border-[#17140f] bg-[#e32524] px-4 py-3 text-sm font-black uppercase tracking-[.08em] text-white transition hover:-translate-y-0.5">Descubrir mi muestra</button>}
      {revealed && <p className="mt-4 text-center text-sm font-bold uppercase tracking-[.08em] text-[#e32524]">La sorpresa ya está al descubierto.</p>}
    </div>
  );
}
