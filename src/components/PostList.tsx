import { BoardPost, formatPostDate } from '../types/board';

interface PostListProps {
  posts: BoardPost[];
  onSelectPost: (post: BoardPost, postNumber: number) => void;
}

export function PostList({ posts, onSelectPost }: PostListProps) {
  const total = posts.length;

  return (
    <div className="bg-white border border-[#E5E3DC] rounded-xl overflow-hidden">
      {/* Desktop Table */}
      <table className="hidden md:table w-full border-collapse table-fixed">
        <colgroup>
          <col className="w-[72px]" />
          <col />
          <col className="w-[140px]" />
          <col className="w-[148px]" />
        </colgroup>
        <thead>
          <tr className="bg-[#FAF9F6] border-b border-[#E5E3DC] text-xs font-semibold text-[#5E5E57]">
            <th scope="col" className="py-3.5 px-4 text-center whitespace-nowrap">
              번호
            </th>
            <th scope="col" className="py-3.5 px-4 text-left whitespace-nowrap">
              제목
            </th>
            <th scope="col" className="py-3.5 px-4 text-left whitespace-nowrap">
              작성자
            </th>
            <th scope="col" className="py-3.5 px-4 text-right whitespace-nowrap">
              작성일
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0EEE8]">
          {posts.map((post, index) => {
            const postNumber = total - index;
            return (
              <tr
                key={post.id}
                className="group transition-colors hover:bg-[#FAF9F6]"
              >
                <td className="py-4 px-4 text-center text-sm text-[#73726B] tabular-nums">
                  {postNumber}
                </td>
                <td className="py-4 px-4 text-left">
                  <button
                    type="button"
                    onClick={() => onSelectPost(post, postNumber)}
                    className="w-full text-left text-[15px] font-medium text-[#1F1F1C] group-hover:text-[#234236] group-hover:underline underline-offset-4 truncate block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234236] rounded"
                  >
                    {post.title}
                  </button>
                </td>
                <td className="py-4 px-4 text-left text-sm text-[#5E5E57] truncate">
                  {post.name}
                </td>
                <td className="py-4 px-4 text-right text-xs text-[#73726B] tabular-nums whitespace-nowrap">
                  {formatPostDate(post.createdAt)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Mobile Stacked List */}
      <ul className="md:hidden divide-y divide-[#F0EEE8]">
        {posts.map((post, index) => {
          const postNumber = total - index;
          return (
            <li key={post.id}>
              <button
                type="button"
                onClick={() => onSelectPost(post, postNumber)}
                className="w-full text-left px-5 py-4 transition-colors hover:bg-[#FAF9F6] active:bg-[#F3F1EA] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#234236]"
              >
                <p className="text-[15.5px] font-medium text-[#1F1F1C] leading-snug break-words">
                  {post.title}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#73726B]">
                  <span className="tabular-nums">No. {postNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#5E5E57] font-medium">{post.name}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.createdAt.toISOString()} className="tabular-nums">
                    {formatPostDate(post.createdAt)}
                  </time>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
