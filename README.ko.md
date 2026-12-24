# GitPeaks

한 주가 능선 하나가 되고, 커밋이 몰린 시간에 봉우리가 솟습니다. Git 기록으로 나만의 산맥 포스터를 만들어 보세요.

[**바로 체험하기 →**](https://quietj00.github.io/gitpeaks/) · [English](README.md) · [오프라인 스튜디오](docs/index.html) · [MIT](LICENSE)

![샘플 커밋 기록으로 그린 26주 산맥](docs/peaks.svg)

Node.js 18 이상과 Git이 있다면 원하는 저장소에서 아래 한 줄로 `peaks.svg`를 만들 수 있습니다. 기존 파일은 덮어씁니다.

```sh
npx github:QuietJ00/gitpeaks
```

## 설치 없이 시작하기

1. [index.html](docs/index.html)에서 **Download raw file**을 눌러 저장한 뒤 브라우저로 여세요. 예시 포스터는 가상 데이터로 만들었습니다.
2. 원하는 저장소에서 UTF-8 터미널로 `git log --format=%ct > peaks.txt`를 실행하세요.
3. **Use your Git history**에서 파일을 선택하고 제목, 기간, 색상을 고르세요.
4. README에는 SVG를, SNS에는 2400 × 1600 PNG를 추천합니다. 저장소에 SVG를 넣고 `![우리 팀의 산맥](peaks.svg)`로 표시할 수 있습니다.

## 터미널에서 만들기

Git과 Node.js 18 이상이 있으면 GitPeaks 폴더에서 바로 실행할 수 있습니다.

```sh
node cli.js --demo -o sample.svg
node cli.js ../your-project --title "프로젝트" --theme Cobalt --weeks 52 -o poster.svg
node cli.js ../your-project -o my-studio.html
```

`npm install -g .`로 로컬 소스를 설치하면 다른 저장소에서도 `gitpeaks` 한 줄로 실행할 수 있습니다. 기본 출력은 현재 폴더의 `peaks.svg`입니다. 같은 이름의 파일은 덮어씁니다.

- `--weeks`로 13주, 26주(기본), 52주 중 하나를 선택합니다.
- `--theme`은 Alpine(기본), Cobalt, Dune, Ink를 지원합니다.
- `--title`은 최대 32자이며 기본값은 저장소 폴더 이름입니다.

**공유 전 확인하세요.** 모든 처리는 로컬에서 이뤄집니다. 개인 기록으로 만든 HTML과 입력 텍스트에는 전체 커밋 시각이 들어 있습니다. 공개할 때는 제목과 활동 패턴, 통계가 표시된 SVG나 PNG를 사용하세요.

## 산맥 읽는 법

가장 앞쪽은 HEAD에서 도달 가능한 커밋 중 커미터 시각이 가장 늦은 주입니다. 왼쪽부터 UTC 월요일 0시에서 일요일 밤까지 이어집니다. 병합 커밋도 포함하며 얕은 복제본에서는 로컬에 있는 기록만 보입니다.

시간당 커밋 수에 1을 더한 뒤 로그를 취해 높이를 정합니다. 봉우리가 겹치고 바위 질감이 더해지므로 정확한 수치는 하단 통계를 참고하세요. 가장 바쁜 날이 여러 개라면 첫날을 표시합니다. 활동이 없는 주는 평평하게 보입니다.

## 기여하기

그림과 색상은 `peaks.js`, 화면은 `studio.html`에서 수정합니다. `npm run demo`로 예시를 다시 만들고 `npm test`로 검증하세요.
