# 스케치 타운 · Sketch Town

그림을 그려 소환수와 마법을 만들어 싸우는 로그라이크 액션 게임입니다. 직접 그린 도형으로 전투 스타일을 구성하고, 시드 기반의 세계를 탐험하며 보스에게 도전합니다.

**[바로 플레이](https://byh-playground.github.io/bloom-sketch-town/)** · [소개 영상](https://byh-playground.github.io/bloom-sketch-town/#/showcase) · [BLOOM PLAYGROUND](https://byh-playground.github.io/bloom-world/playground/)

## 주요 특징

- 도형을 그려 소환수와 마법을 만드는 전투
- 소환수 합체와 성격 선택
- 절차적으로 생성되는 지역 탐험과 보스 전투
- PC 키보드와 모바일 터치 조작

## 플레이 방법

WASD 또는 모바일 스틱으로 이동하고 전장에 도형을 그려 마법을 사용합니다. 소환수를 활용해 지역을 공략합니다.

원본 웹 파일을 HTTP 서버에서 실행하며 별도 게임 빌드는 필요하지 않습니다.

## 로컬 실행

저장소 루트에서 다음 명령을 실행합니다.

```sh
python -m http.server 8080
```

브라우저에서 `http://localhost:8080/`을 엽니다. 게임은 별도 번들 없이 원본 HTML과 모듈을 HTTP 서버에서 읽습니다.

## 관련 문서

- [SVG 렌더러](docs/svg-renderer.md)
- [개발 지침](AGENTS.md)
- [이전 README 기록](docs/readme-archive.md)
- [공통 개발 규칙](https://github.com/byh-playground/bloom-reference)

