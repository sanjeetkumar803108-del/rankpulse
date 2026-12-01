import React, { useState } from 'react';
import { ArrowLeft, BookOpen, ChevronRight } from 'lucide-react';
import { Question } from '../types';
import { EXEMPLAR_BOOK_COVERS } from '../assets/exemplarCovers';
import {
  EXEMPLAR_BOOKS,
  ExemplarBookMeta,
  ExemplarChapterMeta,
} from '../data/exemplarCatalog';

interface ExemplarHubViewProps {
  onLaunchPractice: (title: string, questions: Question[], initialIndex?: number) => void;
  onBack: () => void;
}

export const ExemplarHubView: React.FC<ExemplarHubViewProps> = ({
  onLaunchPractice,
  onBack,
}) => {
  const [selectedBook, setSelectedBook] = useState<ExemplarBookMeta | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleOpenChapter = async (ch: ExemplarChapterMeta) => {
    if (!ch.ready || !ch.fileId || loadingId) return;
    setLoadingId(ch.id);
    try {
      const res = await fetch(`/exemplar_questions/${ch.fileId}.json`);
      if (res.ok) {
        const data: Question[] = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          onLaunchPractice(`${ch.name}`, data);
        }
      }
    } finally {
      setLoadingId(null);
    }
  };

  // SCREEN 2: "<Book> - Chapters" grouped by Section
  if (selectedBook) {
    const sections: { title: string; items: ExemplarChapterMeta[] }[] = [];
    for (const ch of selectedBook.chapters) {
      let grp = sections.find((s) => s.title === ch.section);
      if (!grp) {
        grp = { title: ch.section, items: [] };
        sections.push(grp);
      }
      grp.items.push(ch);
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3 px-1">
          <button
            type="button"
            onClick={() => setSelectedBook(null)}
            className="w-9 h-9 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] flex items-center justify-center shrink-0 hover:bg-slate-50 dark:hover:bg-[#1A2029] active:scale-95 transition-all"
            aria-label="Back to Books"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-lg sm:text-xl text-[#0F172A] dark:text-white truncate">
              {selectedBook.title} - Chapters
            </h1>
            <p className="text-xs text-[#64748B]">
              NCERT Exemplar · Hidden Answers + View Solution
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {sections.map((sec) => (
            <section key={sec.title} className="space-y-2.5">
              <h2 className="font-display font-bold text-[15px] text-[#0F172A] dark:text-white px-1">
                {sec.title}
              </h2>

              <div className="space-y-2.5">
                {sec.items.map((ch) => (
                  <div
                    key={ch.id}
                    className="p-4 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] shadow-sm space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-semibold text-[15px] text-[#0F172A] dark:text-white">
                        {ch.name}
                      </h3>
                      {ch.ready && ch.questionCount && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[11px] font-bold shrink-0">
                          {ch.questionCount} Qs
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={!ch.ready || loadingId === ch.id}
                      onClick={() => handleOpenChapter(ch)}
                      className={`w-full py-2.5 px-4 rounded-full border text-xs font-bold transition-all active:scale-[0.99] ${
                        ch.ready
                          ? 'border-[#E5E7EB] dark:border-[#2A3241] bg-[#FAFAFB] dark:bg-[#0B0D10] hover:border-amber-500/50 text-[#D97706] dark:text-amber-400'
                          : 'border-[#E5E7EB] dark:border-[#222834] bg-slate-50 dark:bg-[#0B0D10]/50 text-[#94A3B8] cursor-not-allowed'
                      }`}
                    >
                      {loadingId === ch.id
                        ? 'Loading Questions...'
                        : ch.ready
                          ? 'Exemplar Questions'
                          : 'Coming Soon'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  // SCREEN 1: "Books"
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 px-1">
        <button
          type="button"
          onClick={onBack}
          className="w-9 h-9 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] flex items-center justify-center shrink-0 hover:bg-slate-50 dark:hover:bg-[#1A2029] active:scale-95 transition-all"
          aria-label="Back to Home"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <h1 className="font-display font-bold text-lg sm:text-xl text-[#0F172A] dark:text-white truncate">
            Books
          </h1>
          <p className="text-xs text-[#64748B]">
            NCERT Exemplar · Class XI &amp; XII (6,556 Questions)
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {EXEMPLAR_BOOKS.map((book) => {
          const totalBookQs = book.chapters.reduce((sum, c) => sum + (c.questionCount || 0), 0);
          return (
            <button
              key={book.id}
              type="button"
              onClick={() => setSelectedBook(book)}
              className="w-full p-3.5 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] shadow-sm hover:border-accent/50 flex items-center justify-between gap-3.5 text-left transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                {EXEMPLAR_BOOK_COVERS[book.id] ? (
                  <div className="w-14 h-14 rounded-2xl bg-white border border-[#E5E7EB]/80 dark:border-[#222834] shadow-sm overflow-hidden shrink-0 flex items-center justify-center p-0.5">
                    <img
                      src={EXEMPLAR_BOOK_COVERS[book.id]}
                      alt={book.title}
                      className="w-full h-full object-contain rounded-xl"
                    />
                  </div>
                ) : (
                  <div
                    className={`w-12 h-14 rounded-xl bg-gradient-to-br ${book.coverBg} text-white flex flex-col items-center justify-between p-1.5 shrink-0 shadow-sm`}
                  >
                    <span className="text-[7px] font-bold tracking-wider opacity-90 leading-none">
                      NCERT
                    </span>
                    <BookOpen className="w-4 h-4 opacity-95" />
                    <span className="text-[7px] font-mono font-bold tracking-tight leading-none">
                      {book.classLevel}
                    </span>
                  </div>
                )}

                <div className="min-w-0">
                  <div className="font-display font-bold text-[15px] sm:text-base text-[#0F172A] dark:text-white truncate">
                    {book.title}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5 flex items-center gap-2">
                    <span>{book.chapters.length} Chapters</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-[10px]">
                      {totalBookQs} Qs
                    </span>
                  </div>
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
