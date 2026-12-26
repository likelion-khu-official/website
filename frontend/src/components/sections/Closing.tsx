import { INSTAGRAM_URL } from '@/data/site';

export default function Closing() {
  return (
    <section
      id="closing"
      aria-labelledby="closing-title"
      className="closing-bg relative flex min-h-[88svh] w-full items-center overflow-hidden px-5 py-24 sm:px-8 sm:py-28 lg:min-h-screen lg:px-12"
    >
      <div className="scroll-reveal mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <p className="break-keep text-lg font-medium tracking-[-0.01em] text-white/55 sm:text-xl">
          아이디어를 현실로 만든 여정,
        </p>
        <h2
          id="closing-title"
          className="mt-4 max-w-5xl text-balance break-keep text-[clamp(38px,5.2vw,68px)] font-semibold leading-[1.12] tracking-[-0.035em] text-white"
        >
          <span className="text-accent">멋쟁이사자처럼</span>과 함께한 시간을 이곳에 남깁니다
        </h2>
        <p className="mt-6 max-w-xl break-keep text-[15px] leading-7 text-white/55 sm:text-base">
          멋쟁이사자처럼 경희대학교는 2026년 14기를 끝으로 활동을 마쳤습니다.
        </p>

        <div className="mt-9 flex w-full justify-center sm:mt-11">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-accent px-7 text-[15px] font-semibold text-white outline-none transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#ff6a35] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#171717] sm:px-8 sm:text-base"
          >
            인스타그램에서 활동 보기
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            >
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
