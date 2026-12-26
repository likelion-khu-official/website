import { GITHUB_ORG_URL, INSTAGRAM_URL, SITE_NAME } from '@/data/site';

// 포스터 제목마다 붙은 `);`를 사이트의 마지막 줄로 쓴다.
export default function Closing() {
  return (
    <footer className="overflow-clip bg-wall text-ink">
      <div className="page-x grid gap-10 pb-8 pt-16 sm:pt-24 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <p aria-hidden className="closing-mark font-latin">
          );
          <span className="closing-caret" />
        </p>
        <div className="lg:pb-8">
          <p className="max-w-[26ch] text-balance break-keep text-[26px] font-semibold leading-[1.35] sm:text-[34px]">
            세미콜론은 한 문장을 마쳤다는 표시입니다. 다음 줄은 각자의 자리에서 이어 씁니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn" href={INSTAGRAM_URL}>
              Instagram
            </a>
            <a className="btn" href={GITHUB_ORG_URL}>
              GitHub
            </a>
          </div>
        </div>
      </div>
      <p className="page-x border-t border-ink/20 py-6 text-sm">© 2026 {SITE_NAME}</p>
    </footer>
  );
}
