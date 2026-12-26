# 프론트엔드

- 정적 사이트다. `next.config.ts`의 `output: 'export'`를 유지한다. API, 쿠키, 미들웨어, 서버 컴포넌트의 요청 시점 렌더링은 쓰지 않는다.
- 부원과 운영진의 이름, 사진, 연락처를 싣지 않는다. 포스터 이미지에 이름이 들어 있으면 지우고 올린다(PainToSpec 앞면이 그런 경우였다).
- 화면을 고치기 전에 `DESIGN.md`를 읽는다.
- 확인: `npm run lint && npm run build`
