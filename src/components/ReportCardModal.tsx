import { useRef, useState } from 'react';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SealStamp } from './SealStamp';

interface ReportCardModalProps {
  onClose: () => void;
}

export function ReportCardModal({ onClose }: ReportCardModalProps) {
  const {
    cultivationSummary,
    rewardsSummary,
    bossProgress,
    bossSignature,
    leaderboardProfile,
    progress,
    notesProgress,
  } = useApp();

  const [displayName, setDisplayName] = useState(
    () => leaderboardProfile?.name || bossSignature?.name || '瞿門弟子'
  );
  const [copiedText, setCopiedText] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const bossCount = Object.keys(bossProgress).length;
  const masteredCount = Object.values(progress).filter((s) => s.mastered).length;
  const readNotesCount = Object.values(notesProgress).filter((s) => s.read).length;
  const dateLabel = new Date().toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const shareText = [
    `📜 《瞿門秘笈 · 修習戰報》`,
    `弟子：${displayName.trim() || '瞿門弟子'}`,
    `江湖境界：${cultivationSummary.rank.title}（${cultivationSummary.score} 分）`,
    `作答正確率：${cultivationSummary.rawAccuracyPct}%（答對不重複題 ${cultivationSummary.solvedUniqueCount} 題）`,
    `連續修行：${rewardsSummary.streaks.currentStreak} 天（最長 ${rewardsSummary.streaks.longestStreak} 天）`,
    `功名錄成就：${rewardsSummary.unlockedAchievementCount} / ${rewardsSummary.achievements.length}`,
    bossCount > 0 ? `華山五絕進度：${bossCount} / 5 關` : null,
    `一起來刷題：https://qumen-math-bible.pages.dev/`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2000);
    } catch {
      window.prompt('複製戰報文字：', shareText);
    }
  };

  const handleDownloadPng = () => {
    setDownloading(true);
    try {
      const canvas = canvasRef.current ?? document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Classical ink-wash dark-gold background
      const grad = ctx.createLinearGradient(0, 0, 0, 1350);
      grad.addColorStop(0, '#181511');
      grad.addColorStop(0.5, '#12100d');
      grad.addColorStop(1, '#0c0b09');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1080, 1350);

      // Subtle double border
      ctx.strokeStyle = 'rgba(200, 166, 100, 0.55)';
      ctx.lineWidth = 4;
      ctx.strokeRect(48, 48, 984, 1254);
      ctx.strokeStyle = 'rgba(200, 166, 100, 0.25)';
      ctx.lineWidth = 2;
      ctx.strokeRect(64, 64, 952, 1222);

      // Seal Stamp
      ctx.fillStyle = '#c44536';
      ctx.fillRect(104, 104, 88, 88);
      ctx.strokeStyle = '#e5be67';
      ctx.lineWidth = 2;
      ctx.strokeRect(108, 108, 80, 80);
      ctx.fillStyle = '#faf7f0';
      ctx.font = 'bold 34px "Noto Serif TC", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('瞿門', 148, 150);

      // Header text
      ctx.textAlign = 'left';
      ctx.fillStyle = '#e5be67';
      ctx.font = 'bold 46px "Noto Serif TC", serif';
      ctx.fillText('《瞿門秘笈》修習戰報卡', 218, 138);
      ctx.fillStyle = '#b8a376';
      ctx.font = '24px "Noto Serif TC", serif';
      ctx.fillText(`高中數學互動題庫 · ${dateLabel}`, 218, 182);

      // Name & Rank block
      ctx.fillStyle = '#f6ebd1';
      ctx.font = 'bold 54px "Noto Serif TC", serif';
      ctx.fillText(displayName.trim() || '瞿門弟子', 104, 290);

      ctx.fillStyle = '#c44536';
      ctx.font = 'bold 32px "Noto Serif TC", serif';
      ctx.fillText(`境界：${cultivationSummary.rank.title}`, 104, 348);

      // Score highlight card
      ctx.fillStyle = 'rgba(229, 190, 103, 0.08)';
      ctx.fillRect(104, 400, 872, 160);
      ctx.strokeStyle = 'rgba(229, 190, 103, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(104, 400, 872, 160);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#b8a376';
      ctx.font = '24px "Noto Serif TC", serif';
      ctx.fillText('客觀修為積分', 540, 444);
      ctx.fillStyle = '#e5be67';
      ctx.font = 'bold 76px monospace';
      ctx.fillText(`${cultivationSummary.score}`, 540, 514);

      // 4 Stat boxes
      const stats = [
        { label: '作答正確率', value: `${cultivationSummary.rawAccuracyPct}%` },
        { label: '不重複答對', value: `${cultivationSummary.solvedUniqueCount} 題` },
        { label: '連續修行', value: `${rewardsSummary.streaks.currentStreak} 天` },
        { label: '功名錄成就', value: `${rewardsSummary.unlockedAchievementCount} / ${rewardsSummary.achievements.length}` },
      ];
      stats.forEach((st, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 104 + col * 448;
        const y = 598 + row * 150;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.fillRect(x, y, 424, 126);
        ctx.strokeStyle = 'rgba(200, 166, 100, 0.25)';
        ctx.strokeRect(x, y, 424, 126);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#b8a376';
        ctx.font = '22px "Noto Serif TC", serif';
        ctx.fillText(st.label, x + 28, y + 40);
        ctx.fillStyle = '#f6ebd1';
        ctx.font = 'bold 42px monospace';
        ctx.fillText(st.value, x + 28, y + 92);
      });

      // Badges & Extra stats
      ctx.textAlign = 'left';
      ctx.fillStyle = '#b8a376';
      ctx.font = '24px "Noto Serif TC", serif';
      const badgeLine =
        rewardsSummary.leaderboardBadges.length > 0
          ? `專屬印信：${rewardsSummary.leaderboardBadges.join(' · ')}`
          : '專屬印信：修習中';
      ctx.fillText(badgeLine, 104, 956);
      ctx.fillText(
        `手動熟練：${masteredCount} 題   |   已讀重點：${readNotesCount} 條   |   華山五絕：${bossCount} / 5 關`,
        104,
        1008
      );

      // Quote
      ctx.fillStyle = '#e5be67';
      ctx.font = 'italic 28px "Noto Serif TC", serif';
      ctx.textAlign = 'center';
      ctx.fillText(`「${cultivationSummary.rank.quote}」`, 540, 1110);

      // Footer
      ctx.strokeStyle = 'rgba(200, 166, 100, 0.25)';
      ctx.beginPath();
      ctx.moveTo(104, 1185);
      ctx.lineTo(976, 1185);
      ctx.stroke();

      ctx.fillStyle = '#9e9789';
      ctx.font = '22px "Noto Serif TC", serif';
      ctx.fillText('原題來源：瞿基德老師《瞿門秘笈》· 經老師授權公開分享', 540, 1228);
      ctx.fillStyle = '#c8a664';
      ctx.font = '20px monospace';
      ctx.fillText('https://qumen-math-bible.pages.dev/', 540, 1264);

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `qumen-report-${new Date().toISOString().slice(0, 10)}.png`;
      a.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs no-print"
      onClick={onClose}
    >
      <div
        className="classical-frame classical-corner-frame rounded-md max-w-lg w-full max-h-[90vh] flex flex-col bg-[var(--bg-card)] text-[var(--text-ink)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-b border-[var(--border-ink)] shrink-0">
          <div className="flex items-center gap-2">
            <SealStamp text="戰報" size="sm" variant="solid" />
            <h3 className="font-serif-tc font-bold text-base">產出《修習戰報卡》</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉"
            className="p-1 text-[var(--text-muted)] hover:text-[var(--text-ink)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">
          <div>
            <label className="block text-xs font-serif-tc text-[var(--text-muted)] mb-1">
              戰報署名（可自由修改）
            </label>
            <input
              type="text"
              maxLength={24}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="輸入姓名或江湖名號"
              className="w-full px-3 py-2 rounded-sm border border-[var(--border-ink)] bg-[var(--bg-subtle)]/50 text-sm text-[var(--text-ink)] focus:outline-none focus:border-[var(--gold-ochre)]"
            />
          </div>

          {/* Preview Card */}
          <div className="rounded-md border border-[var(--gold-ochre)]/50 bg-[#12100d] text-[#f6ebd1] p-5 space-y-3 shadow-md">
            <div className="flex items-center justify-between border-b border-[#c8a664]/30 pb-3">
              <div className="flex items-center gap-2.5">
                <SealStamp text="瞿門" size="sm" variant="solid" className="gold-master-seal" />
                <div>
                  <div className="font-serif-tc font-bold text-sm text-[#e5be67]">
                    《瞿門秘笈》修習戰報
                  </div>
                  <div className="text-[11px] text-[#b8a376]">{dateLabel}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-[#b8a376]">修為積分</div>
                <div className="font-mono font-bold text-xl text-[#e5be67] tabular-nums">
                  {cultivationSummary.score}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-serif-tc font-bold text-lg">
                {displayName.trim() || '瞿門弟子'}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-sm bg-[#c44536]/25 border border-[#c44536]/50 text-[#f2a69c] font-serif-tc">
                {cultivationSummary.rank.title}
              </span>
              {rewardsSummary.leaderboardBadges.map((b) => (
                <span
                  key={b}
                  className="text-[10px] px-1.5 py-0.5 rounded-sm border border-[#e5be67]/50 bg-[#e5be67]/15 text-[#e5be67] font-serif-tc"
                >
                  {b}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded-sm bg-white/5 border border-[#c8a664]/20">
                <div className="text-[10px] text-[#b8a376]">作答正確率</div>
                <div className="font-mono font-bold text-base tabular-nums">
                  {cultivationSummary.rawAccuracyPct}%
                </div>
              </div>
              <div className="p-2 rounded-sm bg-white/5 border border-[#c8a664]/20">
                <div className="text-[10px] text-[#b8a376]">不重複答對</div>
                <div className="font-mono font-bold text-base tabular-nums">
                  {cultivationSummary.solvedUniqueCount} 題
                </div>
              </div>
              <div className="p-2 rounded-sm bg-white/5 border border-[#c8a664]/20">
                <div className="text-[10px] text-[#b8a376]">連續修行</div>
                <div className="font-mono font-bold text-base tabular-nums">
                  {rewardsSummary.streaks.currentStreak} 天
                </div>
              </div>
              <div className="p-2 rounded-sm bg-white/5 border border-[#c8a664]/20">
                <div className="text-[10px] text-[#b8a376]">功名錄成就</div>
                <div className="font-mono font-bold text-base tabular-nums">
                  {rewardsSummary.unlockedAchievementCount} / {rewardsSummary.achievements.length}
                </div>
              </div>
            </div>

            <p className="text-[11px] font-serif-tc text-center text-[#e5be67]/90 italic pt-1">
              「{cultivationSummary.rank.quote}」
            </p>
          </div>

          <canvas ref={canvasRef} className="hidden" />

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] text-xs font-serif-tc cursor-pointer"
            >
              {copiedText ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--jade-green)]" />
                  <span className="text-[var(--jade-green)] font-semibold">已複製文字</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>複製戰績文字</span>
                </>
              )}
            </button>
            <button
              type="button"
              disabled={downloading}
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[var(--gold-ochre)] hover:opacity-90 disabled:opacity-50 text-[#15130f] text-xs font-serif-tc font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloading ? '生成中⋯' : '下載戰報圖片（PNG）'}</span>
            </button>
          </div>
          <p className="text-[11px] text-[var(--text-muted)] text-center flex items-center justify-center gap-1">
            <Share2 className="w-3 h-3" />
            <span>隨時皆可產出分享給同學或老師！</span>
          </p>
        </div>
      </div>
    </div>
  );
}
