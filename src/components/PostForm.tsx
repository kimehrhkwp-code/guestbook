import { FormEvent, useState } from 'react';
import { AlertCircle, ArrowLeft, Send } from 'lucide-react';
import {
  AUTHOR_MAX_LENGTH,
  CONTENT_MAX_LENGTH,
  TITLE_MAX_LENGTH,
} from '../types/board';

interface PostFormProps {
  onSubmit: (title: string, name: string, content: string) => Promise<void>;
  onCancel: () => void;
}

export function PostForm({ onSubmit, onCancel }: PostFormProps) {
  const [title, setTitle] = useState('');
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const trimmedTitle = title.trim();
    const trimmedName = name.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle && !trimmedName && !trimmedContent) {
      setErrorMsg('제목, 작성자 이름, 본문 내용을 모두 입력해 주세요.');
      return;
    }
    if (!trimmedTitle) {
      setErrorMsg('제목을 입력해 주세요.');
      return;
    }
    if (!trimmedName) {
      setErrorMsg('작성자 이름을 입력해 주세요.');
      return;
    }
    if (!trimmedContent) {
      setErrorMsg('본문 내용을 입력해 주세요.');
      return;
    }
    if (trimmedTitle.length > TITLE_MAX_LENGTH) {
      setErrorMsg(`제목은 ${TITLE_MAX_LENGTH}자 이하로 입력해 주세요.`);
      return;
    }
    if (trimmedName.length > AUTHOR_MAX_LENGTH) {
      setErrorMsg(`작성자 이름은 ${AUTHOR_MAX_LENGTH}자 이하로 입력해 주세요.`);
      return;
    }
    if (trimmedContent.length > CONTENT_MAX_LENGTH) {
      setErrorMsg(`본문 내용은 ${CONTENT_MAX_LENGTH}자 이하로 입력해 주세요.`);
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);

    try {
      await onSubmit(trimmedTitle, trimmedName, trimmedContent);
    } catch {
      setErrorMsg('게시글을 등록하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      setSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="post-form-heading" className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5E5E57] hover:text-[#1F1F1C] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234236] rounded"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>목록으로</span>
        </button>
      </div>

      <div className="bg-white border border-[#E5E3DC] rounded-xl p-5 sm:p-8">
        <div className="border-b border-[#E5E3DC] pb-4 mb-6">
          <h2
            id="post-form-heading"
            className="font-serif text-xl sm:text-2xl font-bold text-[#1F1F1C]"
          >
            새 글 작성
          </h2>
          <p className="mt-1 text-sm text-[#5E5E57]">
            로그인 없이 제목과 이름, 본문을 입력해 바로 올릴 수 있습니다.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-4">
            <div>
              <div className="flex items-baseline justify-between mb-1.5 gap-2">
                <label
                  htmlFor="post-title-input"
                  className="block text-sm font-medium text-[#1F1F1C]"
                >
                  제목
                </label>
                <span className="text-xs text-[#73726B] tabular-nums">
                  {title.length}/{TITLE_MAX_LENGTH}
                </span>
              </div>
              <input
                id="post-title-input"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="게시글 제목을 입력해 주세요."
                maxLength={TITLE_MAX_LENGTH}
                disabled={submitting}
                className="w-full h-11 px-3.5 text-[15px] text-[#1F1F1C] placeholder:text-[#8E8D86] bg-[#FAF9F6] border border-[#DFDDD5] rounded-lg transition-colors focus:outline-none focus:bg-white focus:border-[#234236] focus:ring-2 focus:ring-[#234236]/15 disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="post-author-input"
                className="block text-sm font-medium text-[#1F1F1C] mb-1.5"
              >
                작성자 이름
              </label>
              <input
                id="post-author-input"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="예: 숲속여행자"
                maxLength={AUTHOR_MAX_LENGTH}
                autoComplete="nickname"
                disabled={submitting}
                className="w-full h-11 px-3.5 text-[15px] text-[#1F1F1C] placeholder:text-[#8E8D86] bg-[#FAF9F6] border border-[#DFDDD5] rounded-lg transition-colors focus:outline-none focus:bg-white focus:border-[#234236] focus:ring-2 focus:ring-[#234236]/15 disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between mb-1.5 gap-2">
              <label
                htmlFor="post-content-input"
                className="block text-sm font-medium text-[#1F1F1C]"
              >
                본문 내용
              </label>
              <span className="text-xs text-[#73726B] tabular-nums">
                {content.length}/{CONTENT_MAX_LENGTH}
              </span>
            </div>
            <textarea
              id="post-content-input"
              rows={8}
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="나누고 싶은 이야기를 자유롭게 적어 주세요."
              maxLength={CONTENT_MAX_LENGTH}
              disabled={submitting}
              className="w-full px-3.5 py-3 text-[15px] leading-relaxed text-[#1F1F1C] placeholder:text-[#8E8D86] bg-[#FAF9F6] border border-[#DFDDD5] rounded-lg transition-colors resize-y min-h-[180px] focus:outline-none focus:bg-white focus:border-[#234236] focus:ring-2 focus:ring-[#234236]/15 disabled:opacity-60"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-[#F0EEE8]">
            <div className="min-h-[20px]" aria-live="polite">
              {errorMsg && (
                <p
                  role="alert"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9B2C2C]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </p>
              )}
            </div>

            <div className="flex items-center gap-2.5 sm:justify-end">
              <button
                type="button"
                onClick={onCancel}
                disabled={submitting}
                className="flex-1 sm:flex-initial h-11 px-5 text-sm font-medium text-[#1F1F1C] bg-[#FAF9F6] hover:bg-[#EFECE4] border border-[#DFDDD5] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234236]"
              >
                취소
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-white bg-[#234236] hover:bg-[#1A332A] active:scale-[0.99] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234236]"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{submitting ? '등록 중...' : '등록하기'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
