import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BoardPost, formatPostDate } from '../types/board';

interface PostDetailProps {
  post: BoardPost;
  postNumber: number;
  onBack: () => void;
}

export function PostDetail({ post, postNumber, onBack }: PostDetailProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  return (
    <section aria-labelledby="post-detail-title" className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5E5E57] hover:text-[#1F1F1C] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234236] rounded"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>목록으로</span>
        </button>
      </div>

      <article className="bg-white border border-[#E5E3DC] rounded-xl p-6 sm:p-10">
        <header className="border-b border-[#E5E3DC] pb-5 mb-6">
          <p className="text-xs text-[#73726B] tabular-nums mb-2">
            번호 {postNumber}
          </p>
          <h2
            id="post-detail-title"
            className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1F1C] leading-snug text-balance break-words"
          >
            {post.title}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#5E5E57]">
            <span className="font-medium text-[#234236]">{post.name}</span>
            <span aria-hidden="true" className="text-[#CBC8BE]">
              ·
            </span>
            <time
              dateTime={post.createdAt.toISOString()}
              className="text-xs sm:text-sm text-[#73726B] tabular-nums"
            >
              {formatPostDate(post.createdAt)}
            </time>
          </div>
        </header>

        <div className="text-[15.5px] leading-[1.85] text-[#1F1F1C] whitespace-pre-wrap break-words min-h-[160px]">
          {post.content}
        </div>

        <footer className="mt-10 pt-5 border-t border-[#F0EEE8] flex justify-end">
          <button
            type="button"
            onClick={onBack}
            className="h-10 px-5 text-sm font-medium text-[#1F1F1C] bg-[#FAF9F6] hover:bg-[#EFECE4] border border-[#DFDDD5] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234236]"
          >
            목록으로
          </button>
        </footer>
      </article>
    </section>
  );
}
