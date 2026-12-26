import type { CSSProperties } from 'react';

// 활동을 마치면서 프로젝트 내용은 모두 내렸다. 남은 카드는 실제 포스터를 흐리게 한 것이 아니라
// 도형으로 그린 자리 표시라서, 소스를 열어 봐도 원본이 나오지 않는다.
type Veil = { distance: number; letters: number[]; panel: string; shape: string };

const veils: Veil[] = [
  { distance: -2, letters: [30, 22, 26], panel: 'linear-gradient(135deg,#dfe6ea,#9fb4c4)', shape: '#3c5870' },
  { distance: -1, letters: [24, 34], panel: 'linear-gradient(135deg,#f2f2f2,#cfcfcf)', shape: '#8e1126' },
  { distance: 0, letters: [26, 24, 30], panel: 'linear-gradient(135deg,#f3e6cf,#dcc49c)', shape: '#6d3b24' },
  { distance: 1, letters: [36, 28], panel: 'linear-gradient(135deg,#23264d,#141a33)', shape: '#e2643a' },
  { distance: 2, letters: [22, 20, 26], panel: 'linear-gradient(135deg,#1d2a44,#101624)', shape: '#4c6fa8' },
  { distance: 3, letters: [40, 24], panel: 'linear-gradient(135deg,#2a1216,#120c10)', shape: '#b8324a' },
];

function cardStyle(distance: number): CSSProperties {
  const direction = Math.sign(distance);
  const depth = Math.abs(distance);
  const x = direction * (depth === 0 ? 0 : 53 + Math.min(depth - 1, 2) * 16);

  return {
    '--card-x': `${x}%`,
    '--card-rotate': `${direction * -52}deg`,
    '--card-scale': `${Math.max(0.66, 1 - depth * 0.11)}`,
    zIndex: veils.length - depth,
    opacity: Math.max(0.34, 1 - depth * 0.2),
  } as CSSProperties;
}

function VeiledPoster({ letters, panel, shape }: Veil) {
  return (
    <div className="project-veil-poster">
      <div className="flex h-[52%] items-center gap-[4%] px-[9%]">
        {letters.map((width, index) => (
          <span key={index} className="h-[34%] rounded-[3px] bg-accent" style={{ width: `${width}%` }} />
        ))}
      </div>
      <div className="relative h-[48%]" style={{ background: panel }}>
        <span className="absolute left-[10%] top-[24%] h-[14%] w-[38%] rounded-sm" style={{ background: shape }} />
        <span className="absolute left-[10%] top-[48%] h-[8%] w-[30%] rounded-sm opacity-60" style={{ background: shape }} />
        <span className="absolute bottom-0 right-[12%] h-[78%] w-[28%] rounded-t-lg" style={{ background: shape }} />
      </div>
    </div>
  );
}

export default function Project() {
  return (
    <section
      id="project"
      className="project-section relative flex flex-col justify-center overflow-hidden bg-[#131313] px-5 py-20 sm:px-10 sm:py-24 lg:px-16"
    >
      <div className="relative mx-auto w-full max-w-[1440px]">
        <div className="scroll-reveal">
          <p className="landing-section-kicker">
            Our projects
          </p>
          <h2 className="landing-section-title mt-3 max-w-4xl break-keep">
            아이디어부터 서비스까지
          </h2>
          <p className="landing-section-copy mt-4 max-w-3xl break-keep">
            아이디어 대회 기획부터 직접 개발한 서비스까지, 멋쟁이사자처럼 경희대 멤버들이 함께 만들었습니다.
          </p>
        </div>

        <div className="scroll-reveal relative mt-4" style={{ '--reveal-y': '28px' } as CSSProperties}>
          <div aria-hidden className="project-coverflow-stage">
            {veils.map((veil) => (
              <div
                key={veil.distance}
                className={`project-coverflow-card ${veil.distance === 0 ? 'is-active' : ''}`}
                style={cardStyle(veil.distance)}
              >
                <VeiledPoster {...veil} />
              </div>
            ))}
          </div>

          <div className="project-veil-message">
            <span className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white sm:size-12">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-[18px] sm:size-5"
              >
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
            </span>
            <p className="mt-3 break-keep text-[17px] font-semibold tracking-[-0.02em] text-white sm:mt-4 sm:text-[22px]">
              공개를 마친 프로젝트입니다
            </p>
            <p className="mt-1.5 break-keep text-[13px] leading-5 text-white/75 sm:mt-2 sm:text-[15px] sm:leading-6">
              활동을 마치면서
              <br />
              14기의 프로젝트를 비공개로 전환했습니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
