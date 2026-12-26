# likelion-khu.com

멋쟁이사자처럼 경희대학교 14기의 프로젝트를 보여 주는 정적 사이트입니다. Next.js로 HTML을 만들어 내보내고(`output: 'export'`), Vercel이 그 파일을 그대로 서빙합니다. 서버, DB, 로그인은 없습니다.

## 실행

```bash
npm ci
npm run dev       # http://localhost:3000
npm run build     # out/ 에 정적 파일 생성
npm run preview   # out/ 을 로컬에서 확인
```

## 내용을 고칠 때

- 프로젝트 문구: `src/data/projects.ts`
- 링크, 트랙, 연간 일정: `src/data/site.ts`
- 포스터와 픽토그램: `public/projects/` (`{slug}-front`, `{slug}-about`은 너비 540과 1080 두 벌, `{slug}-mark`는 투명 배경)
- 공유용 이미지: `public/og-image.png`, `public/og/{slug}.png` (1200×630)

`main`에 머지하면 Vercel이 자동으로 배포합니다. 옛 주소의 리다이렉트는 `vercel.json`에 있습니다.
