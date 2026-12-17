import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BarChart3, BookOpen, Moon, Shuffle, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Layout({ children }: { children: ReactNode }) {
  const { theme, toggleTheme, progress, indexData } = useApp();

  const masteredCount = Object.values(progress).filter((s) => s.mastered).length;
  const totalCount = indexData?.stats.originalCount ?? 797;

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white dark:bg-indigo-500'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-lg tracking-tight text-slate-900 dark:text-white shrink-0"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white text-sm font-extrabold shadow-sm">
              瞿
            </span>
            <span>瞿門秘笈</span>
            <span className="hidden sm:inline-block text-xs font-normal px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              高中數學題庫
            </span>
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2">
            <NavLink to="/" end className={navClass}>
              <BookOpen className="w-4 h-4" />
              <span className="hidden xs:inline sm:inline">題庫瀏覽</span>
            </NavLink>
            <NavLink to="/practice" className={navClass}>
              <Shuffle className="w-4 h-4" />
              <span className="hidden xs:inline sm:inline">模擬練習</span>
            </NavLink>
            <NavLink to="/stats" className={navClass}>
              <BarChart3 className="w-4 h-4" />
              <span className="hidden xs:inline sm:inline">學習統計</span>
            </NavLink>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/stats"
              title="已熟練題數"
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800"
            >
              <span>已熟練</span>
              <span className="font-bold">
                {masteredCount}/{totalCount}
              </span>
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? '切換為淺色模式' : '切換為深色模式'}
              title={theme === 'dark' ? '切換為淺色模式' : '切換為深色模式'}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6">{children}</main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 py-5 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p className="font-medium text-slate-600 dark:text-slate-300">
            原題來源：瞿基德老師《瞿門秘笈》，經老師授權公開分享
          </p>
          <p>
            收錄 {indexData?.stats.originalCount ?? 797} 題原題、
            {indexData?.stats.variantCount ?? 1594} 題變體（共{' '}
            {indexData?.stats.totalCount ?? 2391} 題）
          </p>
        </div>
      </footer>
    </div>
  );
}
