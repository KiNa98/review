# REVIEW ARCHIVE

게임·음악·콘텐츠 리뷰 및 아이디어 노트를 모은 5페이지 정적 사이트입니다.
별도 빌드 과정, 서버, API, 외부 라이브러리 없이 작동합니다. 음악 썸네일 표시와 외부 영상 감상에는 인터넷 연결이 필요합니다. 모든 공식 링크는 새 탭에서 열립니다. 미리보기에서 외부 링크가 차단될 경우 내려받은 HTML을 일반 브라우저에서 열어 확인하세요.

## 페이지

- index.html — 메인: 최신 아이디어 및 이미지가 있는 최신 게시글 3편
- games.html — 게임 리뷰
- music.html — 음악 리뷰
- contents.html — 콘텐츠 리뷰
- ideas.html — 아이디어 노트

## GitHub Pages 배포

1. GitHub에서 새 공개 저장소를 만듭니다. 추천 이름은 `review`입니다.
2. 이 압축 파일의 모든 파일(5개의 HTML 파일, style.css, script.js, README.md, .nojekyll)과 assets 폴더를 저장소 최상위에 올립니다.
3. 저장소 Settings → Pages → Build and deployment → Source를 Deploy from a branch로 설정합니다.
4. Branch에서 main, 폴더에서 /(root)를 선택하고 Save합니다.
5. 계정이 kina98이고 저장소 이름이 review라면 기본 주소는 `https://kina98.github.io/review/`가 됩니다.

로컬에서 실제 페이지 구성을 확인하려면 압축을 풀고 index.html을 여세요. 다른 HTML 파일과 CSS/JS를 같은 폴더에 유지해야 합니다.

## 포트폴리오에서 연결

리뷰 아카이브 버튼: `https://kina98.github.io/review/`

최신 아이디어 버튼: `https://kina98.github.io/review/ideas.html#idea-cthulhu`

최신 아이디어 버튼은 해당 노트가 있는 페이지에서 노트 위치로 이동합니다. 본문은 접힌 상태로 시작합니다.
저장소명이나 도메인을 변경하면 주소의 앞부분을 수정하세요.

## 독립 도메인 사용

등록한 도메인 또는 서브도메인을 GitHub Pages Settings → Custom domain에 입력하고
도메인 제공자의 DNS를 구성하세요. 서브도메인은 CNAME을 해당 계정의
`kina98.github.io`로 연결합니다. GitHub에서 도메인 검증을 먼저 진행하는 것을 권장합니다.
설정 및 HTTPS 발급을 확인한 뒤 포트폴리오의 연결 주소도 변경하세요.
실제 사용할 도메인이 결정되지 않았으므로 CNAME 파일은 미리 포함하지 않았습니다.

- [GitHub 공식 배포 가이드](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub 공식 커스텀 도메인 가이드](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## 콘텐츠 편집

- 게임 리뷰: 좌측 대표 이미지, 우측 제목·정보·플레이 기록, 하단 Review와 중단/복귀 경험.
- 음악 리뷰: 좌측 공식 YouTube 영상 썸네일과 감상 링크, 우측 기본 정보와 전반적 감상, 하단 가사·언어·활용 등 추가 분석.
- 아이디어 노트: 방명록형 좌측 요약과 우측 본문. 이미지 파일이 있는 경우만 첨부 이미지 버튼을 표시합니다.
- 게임·음악·아이디어의 리뷰 본문 항목은 기본 접힘 상태이며, 개별적으로 펼치거나 각 게시글의 본문 모두 펼치기/접기 버튼을 사용할 수 있습니다.
- 각 분류 페이지의 `article.review-card`에 해당 글의 이미지 경로, 정보, 본문이 담겨 있습니다.
- 메인 페이지에는 스타레일 리뷰, 문학강의 음악 리뷰, EARTH RE:BUILDING 창작 회고를 배치했습니다. 새 글을 올릴 때 index.html의 featured-post 카드 제목, 설명, 링크 및 이미지 data-src를 변경하세요. 본문은 각 분류 페이지에만 유지됩니다.
- 글 ID는 해당 페이지 안에서 중복되지 않게 유지하세요. 해당 ID가 메뉴·본문 링크 및 복사 링크에 사용됩니다.
- 메인의 카드는 해당 글의 원래 분류 페이지로 이동하고 본문은 자동으로 펼치지 않습니다. 개별 본문 단락의 고유 링크는 해당 단락을 펼칩니다.
- 게임 및 창작 회고 대표 이미지는 assets/images 폴더에 지정된 이름으로 넣습니다. 가로 16:9 비율을 권장합니다. 파일명은 assets/images/README.md 참조. 음악 리뷰는 제공된 공식 YouTube 영상의 썸네일 또는 문학강의의 공식 싱글 재킷을 사용하고, 해당 링크를 클릭하면 YouTube에서 열립니다. 썸네일이 표시되지 않더라도 링크는 이용할 수 있습니다.
- `style.css`는 색상, 레이아웃 및 모바일 디자인을 제어합니다.
- `script.js`는 페이지 내 검색, 상세 접기/펼치기, 메뉴, 해시 앵커, 복사, 맨 위 버튼을 담당합니다.
- 미등록 분류는 비활성 상태로 표시합니다. 공개용 전적은 제공된 공식 기록의 수치만 반영하며, 닉네임·UID·전적 원본 화면은 포함하지 않습니다.
- 음원 및 영상은 독립적으로 저장하거나 재생하지 않고 공식 제공 페이지로 연결하며, 대표 링크를 글 상단에 두고 관련 영상/버전은 문장 옆 링크로 연결합니다.

## 배포 전 확인

- 게임 리뷰 3편과 붕괴 3rd 플레이 기록 1개(리뷰 미작성), 음악 리뷰 6편, 아이디어 노트 6편을 원래 분류 페이지에 배치했습니다.
- AI 관련 고찰의 시작점으로 참고 영상 링크를 해당 그룹 상단에 추가했습니다.
- 음악 리뷰 「문학강의(文学講義)」는 통합 검토본의 재구성 원고입니다.
- 아이디어 노트의 본문은 기존 논의와 확인 가능한 요약을 토대로 다시 편집한 검토용 원고입니다. 게시 전 표현과 사실을 확인하세요.
- 공개 보류인 「태양을 가져온 자」와 미작성 리뷰는 소스에 넣지 않았습니다.
- 외부 링크의 재생 가능성은 게시 전 직접 확인하세요.
