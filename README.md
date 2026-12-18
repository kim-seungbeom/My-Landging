# My-Landging
SKT FLY AI 랜딩페이지 실습 · Doc-agent

[**랜딩페이지 열기**](https://kim-seungbeom.github.io/My-Landging/) · [데모 체험하기](https://kim-seungbeom.github.io/My-Landging/#features) · [배포 내역](https://github.com/kim-seungbeom/My-Landging/actions/workflows/deploy.yml)

## 소리로 읽고, 손끝으로 찾다.

Doc-agent는 시각장애인이 종이 문서를 촬영하고 내용을 확인한 뒤, 체크하거나 서명할 위치를 찾도록 돕는 AI 문서 도우미입니다.

이 페이지에서는 예시 동의서를 사용해 촬영 방향 안내, 원문 듣기, 문서에 질문하기, 손끝으로 작성 위치 찾기를 차례로 체험할 수 있습니다. 웹 데모는 카메라와 마이크를 사용하지 않습니다. ‘음성으로 듣기’는 브라우저의 음성 합성 기능을 사용합니다.

대기자 등록은 실습용입니다. 예시 이메일 주소는 해당 브라우저에만 저장되며, 서버로 전송되거나 메일이 발송되지 않습니다. ‘등록 기록 지우기’로 삭제할 수 있습니다.

## 기획과 구현

- [아이디어 캔버스](docs/ideas.md) · [실습 목표](docs/idea.md) · [랜딩페이지 명세](docs/landing-spec.md)
- [화면 문구와 FAQ](src/content.js) · [색상과 레이아웃](src/App.css) · [대기자 등록](src/components/Waitlist.jsx)

## 로컬 실행

Node.js 22.12 이상에서 다음 명령을 실행하고 터미널에 표시된 주소를 엽니다.

```sh
npm ci
npm run dev
```

## GitHub Pages

[실습 가이드](https://github.com/dokyunkim-gl/tradelog-rescue/blob/main/hands-on-lab-guide-part2.md)에 따라 React와 Vite로 구성했습니다. 이 저장소의 기본 브랜치인 `master`에 푸시하면 [GitHub Actions](.github/workflows/deploy.yml)가 `dist/`를 빌드해 GitHub Pages에 게시합니다.

배포 경로를 로컬에서 확인하려면 다음 명령을 실행합니다.

```sh
VITE_BASE=/My-Landging/ npm run build
VITE_BASE=/My-Landging/ npm run preview
```
