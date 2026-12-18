import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { Eraser, Maximize2, Minimize2, PenTool, RotateCcw, Trash2 } from 'lucide-react';

type ToolKind = 'ink' | 'red' | 'eraser';

interface Stroke {
  tool: ToolKind;
  points: Array<{ x: number; y: number }>;
}

export function ScratchpadCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const activeStrokeRef = useRef<Stroke | null>(null);

  const [tool, setTool] = useState<ToolKind>('ink');
  const [tall, setTall] = useState(false);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const styles = getComputedStyle(document.documentElement);
    const inkColor = styles.getPropertyValue('--text-ink').trim() || '#ece6da';
    const redColor = styles.getPropertyValue('--seal-red').trim() || '#c44536';

    const drawStroke = (st: Stroke) => {
      if (st.points.length === 0) return;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (st.tool === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
        ctx.lineWidth = 18;
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = st.tool === 'red' ? redColor : inkColor;
        ctx.lineWidth = 2.2;
      }

      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      if (st.points.length === 1) {
        ctx.lineTo(st.points[0].x + 0.1, st.points[0].y + 0.1);
      } else {
        for (let i = 1; i < st.points.length; i++) {
          const prev = st.points[i - 1];
          const cur = st.points[i];
          const mx = (prev.x + cur.x) / 2;
          const my = (prev.y + cur.y) / 2;
          ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
        }
        const last = st.points[st.points.length - 1];
        ctx.lineTo(last.x, last.y);
      }
      ctx.stroke();
      ctx.restore();
    };

    for (const s of strokesRef.current) drawStroke(s);
    if (activeStrokeRef.current) drawStroke(activeStrokeRef.current);
    ctx.restore();
  }, []);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    redraw();
  }, [redraw]);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas, tall]);

  const getPoint = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    activeStrokeRef.current = { tool, points: [getPoint(e)] };
    redraw();
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) return;
    activeStrokeRef.current.points.push(getPoint(e));
    redraw();
  };

  const finishStroke = () => {
    if (!activeStrokeRef.current) return;
    strokesRef.current.push(activeStrokeRef.current);
    activeStrokeRef.current = null;
    redraw();
  };

  const handleUndo = () => {
    strokesRef.current.pop();
    redraw();
  };

  const handleClear = () => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    redraw();
  };

  return (
    <div className="rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/30 overflow-hidden">
      <div className="px-3 py-2 border-b border-[var(--border-ink)]/70 bg-[var(--bg-subtle)]/60 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTool('ink')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border font-serif-tc cursor-pointer ${
              tool === 'ink'
                ? 'bg-[var(--text-ink)] text-[var(--bg-card)] border-[var(--text-ink)]'
                : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
            }`}
          >
            <PenTool className="w-3 h-3" />
            <span>墨筆</span>
          </button>
          <button
            type="button"
            onClick={() => setTool('red')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border font-serif-tc cursor-pointer ${
              tool === 'red'
                ? 'bg-[var(--seal-red)] text-[#faf7f0] border-[var(--seal-red)]'
                : 'border-[var(--border-ink)] text-[var(--seal-red)] hover:bg-[var(--seal-red)]/10'
            }`}
          >
            <PenTool className="w-3 h-3" />
            <span>朱筆</span>
          </button>
          <button
            type="button"
            onClick={() => setTool('eraser')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border font-serif-tc cursor-pointer ${
              tool === 'eraser'
                ? 'bg-[var(--mineral-blue)] text-[#faf7f0] border-[var(--mineral-blue)]'
                : 'border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
            }`}
          >
            <Eraser className="w-3 h-3" />
            <span>橡皮擦</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndo}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-sm border border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] font-serif-tc cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>復原</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-sm border border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--seal-red)] font-serif-tc cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
            <span>清空</span>
          </button>
          <button
            type="button"
            onClick={() => setTall((v) => !v)}
            title={tall ? '縮小高度' : '加高計算紙'}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-sm border border-[var(--border-ink)] text-[var(--text-muted)] hover:text-[var(--text-ink)] font-serif-tc cursor-pointer"
          >
            {tall ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
            <span className="hidden sm:inline">{tall ? '還原' : '加高'}</span>
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        style={{ touchAction: 'none' }}
        className={`w-full block bg-[var(--bg-card)]/70 cursor-crosshair ${
          tall ? 'h-[400px]' : 'h-[240px]'
        }`}
      />
    </div>
  );
}
