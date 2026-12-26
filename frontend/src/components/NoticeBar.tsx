import Link from 'next/link';

// 활동 종료 안내 띠. 고정하지 않고 본문과 함께 스크롤되어 사라지므로 닫기 버튼을 두지 않는다.
// 높이는 --notice-h로 정해져 있어 한 줄을 넘기면 안 된다. 좁은 화면에서는 짧은 문구를 쓴다.
const barClass =
  'flex h-[var(--notice-h)] w-full items-center justify-center gap-4 whitespace-nowrap bg-accent px-4 text-[13px] font-semibold tracking-[-0.01em] text-background sm:text-sm';

function Message() {
  return (
    <p>
      <span className="hidden md:inline">멋쟁이사자처럼 경희대학교는 </span>
      2026년 14기를 끝으로 활동을 마쳤습니다
      <span className="hidden lg:inline">. 새로운 부원은 모집하지 않습니다.</span>
    </p>
  );
}

export default function NoticeBar({ href }: { href?: string }) {
  if (!href) {
    return (
      <aside aria-label="활동 종료 안내" className={barClass}>
        <Message />
      </aside>
    );
  }

  return (
    <aside aria-label="활동 종료 안내">
      <Link
        href={href}
        className={`${barClass} group outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-background`}
      >
        <Message />
        <span className="inline-flex items-center gap-1.5">
          <span className="hidden underline decoration-background/40 underline-offset-4 transition-colors group-hover:decoration-background sm:inline">
            14기 프로젝트 보기
          </span>
          <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </Link>
    </aside>
  );
}
