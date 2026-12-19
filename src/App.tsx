import { useCallback, useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  PenLine,
  RefreshCw,
} from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PostDetail } from './components/PostDetail';
import { PostForm } from './components/PostForm';
import { PostList } from './components/PostList';
import {
  buildFirestoreErrorInfo,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';
import { BoardPost, POSTS_COLLECTION, POSTS_PAGE_LIMIT } from './types/board';

const HERO_IMAGE_PATH = '/src/assets/images/cabin_guestbook_hero_1797643654802.jpg';

type BoardView = 'list' | 'write' | 'detail';

function BoardApp() {
  const [posts, setPosts] = useState<BoardPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const [view, setView] = useState<BoardView>('list');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setLoadError(null);

    const postsQuery = query(
      collection(db, POSTS_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(POSTS_PAGE_LIMIT),
    );

    const unsubscribe = onSnapshot(
      postsQuery,
      (snapshot) => {
        const nextPosts: BoardPost[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const rawTimestamp = data.createdAt;
          const resolvedDate =
            rawTimestamp instanceof Timestamp ? rawTimestamp.toDate() : new Date();

          return {
            id: docSnap.id,
            title: typeof data.title === 'string' ? data.title : '',
            name: typeof data.name === 'string' ? data.name : '',
            content: typeof data.content === 'string' ? data.content : '',
            createdAt: resolvedDate,
          };
        });

        setPosts(nextPosts);
        setLoading(false);
        setLoadError(null);
      },
      (error) => {
        const info = buildFirestoreErrorInfo(
          error,
          OperationType.LIST,
          POSTS_COLLECTION,
        );
        console.error('Firestore Error: ', JSON.stringify(info));
        setLoadError('게시글 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [retryKey]);

  const handleCreatePost = useCallback(
    async (title: string, name: string, content: string) => {
      try {
        await addDoc(collection(db, POSTS_COLLECTION), {
          title,
          name,
          content,
          createdAt: serverTimestamp(),
        });
        setView('list');
        setSelectedPostId(null);
        setNotice('새 글이 등록되었습니다.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, POSTS_COLLECTION);
      }
    },
    [],
  );

  const handleSelectPost = useCallback((post: BoardPost) => {
    setSelectedPostId(post.id);
    setNotice(null);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToList = useCallback(() => {
    setView('list');
    setSelectedPostId(null);
  }, []);

  const handleOpenWrite = useCallback(() => {
    setNotice(null);
    setView('write');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const selectedIndex = selectedPostId
    ? posts.findIndex((item) => item.id === selectedPostId)
    : -1;
  const selectedPost = selectedIndex >= 0 ? posts[selectedIndex] : null;
  const selectedPostNumber = selectedIndex >= 0 ? posts.length - selectedIndex : 0;

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#1F1F1C]">
      <main className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
        {/* Editorial Hero Header */}
        <header className="relative overflow-hidden rounded-xl border border-[#E5E3DC] bg-[#234236]">
          {!heroImgFailed ? (
            <img
              src={HERO_IMAGE_PATH}
              alt="안개 낀 소나무 숲이 보이는 따뜻한 오두막 나무 책상 위 찻잔과 노트"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-44 sm:h-56 md:h-64 object-cover object-center block"
            />
          ) : (
            <div
              className="w-full h-44 sm:h-56 md:h-64 bg-gradient-to-br from-[#234236] via-[#2F5243] to-[#1A332A]"
              aria-hidden="true"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10 flex flex-col justify-end p-6 sm:p-8">
            <p className="text-xs sm:text-sm font-medium text-white/85 tracking-wide mb-1.5">
              오두막 방명록
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              오두막 게시판
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-white/90 leading-relaxed max-w-xl">
              로그인 없이 누구나 짧은 안부와 이야기를 자유롭게 남기고 나눌 수 있는 공간입니다.
            </p>
          </div>
        </header>

        {/* Main Content Views */}
        {view === 'write' ? (
          <PostForm onSubmit={handleCreatePost} onCancel={handleBackToList} />
        ) : view === 'detail' && selectedPost ? (
          <PostDetail
            post={selectedPost}
            postNumber={selectedPostNumber}
            onBack={handleBackToList}
          />
        ) : (
          <section aria-labelledby="board-list-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E3DC] pb-4">
              <div>
                <h2
                  id="board-list-heading"
                  className="font-serif text-xl sm:text-2xl font-bold text-[#1F1F1C]"
                >
                  게시글 목록
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#73726B] tabular-nums">
                  {loading ? '불러오는 중' : `총 ${posts.length}개의 글 · 최신순`}
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenWrite}
                className="inline-flex items-center justify-center gap-2 h-10 sm:h-11 px-5 text-sm font-semibold text-white bg-[#234236] hover:bg-[#1A332A] active:scale-[0.99] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234236]"
              >
                <PenLine className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>글쓰기</span>
              </button>
            </div>

            {notice && (
              <p
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#234236]"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{notice}</span>
              </p>
            )}

            {loading ? (
              <div
                className="bg-white border border-[#E5E3DC] rounded-xl divide-y divide-[#F0EEE8]"
                aria-label="게시글 불러오는 중"
              >
                {[0, 1, 2, 3, 4].map((idx) => (
                  <div
                    key={idx}
                    className="px-5 py-4 flex items-center justify-between gap-4 animate-pulse"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="h-4 w-7 bg-[#EAE8E1] rounded hidden md:block" />
                      <div className="h-4 bg-[#EAE8E1] rounded w-2/3" />
                    </div>
                    <div className="h-4 w-20 bg-[#EAE8E1] rounded hidden md:block" />
                    <div className="h-3 w-24 bg-[#EAE8E1] rounded hidden md:block" />
                  </div>
                ))}
              </div>
            ) : loadError ? (
              <div
                role="alert"
                className="bg-white border border-[#E5E3DC] rounded-xl p-8 text-center space-y-4"
              >
                <AlertCircle className="w-7 h-7 text-[#9B2C2C] mx-auto" aria-hidden="true" />
                <p className="text-sm sm:text-[15px] text-[#5E5E57]">{loadError}</p>
                <button
                  type="button"
                  onClick={() => setRetryKey((prev) => prev + 1)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#1F1F1C] bg-[#FAF9F6] hover:bg-[#EFECE4] border border-[#DFDDD5] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234236]"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>다시 불러오기</span>
                </button>
              </div>
            ) : posts.length === 0 ? (
              <div className="bg-white border border-[#E5E3DC] rounded-xl px-6 py-14 text-center space-y-3">
                <BookOpen className="w-7 h-7 text-[#73726B] mx-auto" aria-hidden="true" />
                <p className="font-serif text-lg font-bold text-[#1F1F1C]">
                  아직 등록된 게시글이 없습니다
                </p>
                <p className="text-sm text-[#5E5E57]">
                  오른쪽 위 ‘글쓰기’ 버튼을 눌러 첫 번째 이야기를 남겨 보세요.
                </p>
              </div>
            ) : (
              <PostList posts={posts} onSelectPost={handleSelectPost} />
            )}
          </section>
        )}

        <footer className="pt-4 pb-6 text-center">
          <p className="text-xs text-[#73726B]">오두막 방명록</p>
        </footer>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BoardApp />
    </ErrorBoundary>
  );
}
