# likelion-khu.com

멋쟁이사자처럼 경희대학교 활동을 기록해 둔 정적 사이트입니다. Next.js로 HTML을 만들어 내보내고(`output: 'export'`), Vercel이 그 파일을 그대로 서빙합니다. 서버, DB, 로그인은 없습니다.

## 실행

```bash
npm ci
npm run dev       # http://localhost:3000
npm run build     # out/ 에 정적 파일 생성
npm run preview   # out/ 을 로컬에서 확인
```

## 내용을 고칠 때

- 첫 화면의 각 섹션: `src/components/sections/`
- FAQ: `src/lib/faq.ts`
- 맨 위 안내 띠: `src/components/NoticeBar.tsx`
- 공유용 이미지: `public/og-image.jpg` (1200×630)
- 글꼴: `src/fonts/Pretendard-site.woff2`는 지금 쓰인 글자만 담았다. 새 글자를 써도 원본 Pretendard에서 자동으로 채워지므로 다시 만들지 않아도 된다.

프로젝트 섹션은 2026년 12월에 비공개로 바꿨다. 카드 안의 흐린 그림은 도형이고 실제 포스터가 아니다.

`main`에 머지하면 Vercel이 자동으로 배포합니다. 옛 주소의 리다이렉트는 `vercel.json`에 있습니다.
