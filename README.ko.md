<p align="center"><img src="icons/icon128.png" width="112" height="112" alt="ASMR.one Work Filter icon"></p>

<h1 align="center">ASMR.one Work Filter v2.6.2</h1>

**문제 제보 및 의견 (코드 블록의 복사 버튼을 누르세요):**

```text
trustps0912@gmail.com
```

<p align="center"><strong>공식 릴리스 · Chrome / Edge · Manifest V3</strong><br>MIT License</p>

<p align="center"><a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">공식 웹사이트</a> · <a href="https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=ko">Chrome 웹 스토어</a> · <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.6.2/asmrone-filter-v2.6.2-source-public.zip">소스 코드 아카이브</a> · <a href="LICENSE">라이선스</a></p>

[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md) · 한국어

## 인터페이스 스크린샷

<p align="center"><img src="docs/assets/screenshots/01_Korean.webp" width="900" alt="ASMR.one Work Filter 한국어 화면"></p>

## 주요 기능

- **계정 기록 필터**: Rated, 듣고 싶음(Marked), Listening, Listened, Replay, Postponed 작품을 각각 숨길 수 있습니다.
- **두 가지 필터 모드**: 페이지를 새로고침할 때만 필터링하거나 실시간 필터링을 사용할 수 있습니다.
- **실시간 증분 업데이트**: 처음에 전체 계정 기록과 사용자 지정 재생목록을 읽고, 평가 또는 듣고 싶음 변경이 성공하면 해당 작품만 갱신합니다.
- **새로고침 시 강제 동기화**: 일반 Works 페이지를 새로고침하면 전체 목록을 자동으로 업데이트합니다. 수동 강제 새로고침도 지원합니다.
- **여러 재생목록 저장**: 여러 목록을 추가하고 개별 삭제할 수 있으며, 저장된 모든 목록을 합쳐 필터링합니다.
- **브라우저 키보드 단축키**: 브라우저 확장 프로그램 단축키 설정에서 목록 강제 새로고침과 한 번에 표시/숨기기를 지정할 수 있습니다.
- **5개 언어 내장**: 중국어 번체, 중국어 간체, 영어, 일본어, 한국어. 브라우저 언어 자동 감지와 수동 변경을 지원합니다.
- **안전한 적용 범위**: 자동 숨김은 일반 `/works` 목록에서만 실행되며 작품 상세, 즐겨찾기, 개인 진행 기록 페이지에는 영향을 주지 않습니다.
- **상태 및 내보내기**: 읽기/숨김 통계를 확인하고 계정 기록을 선택한 재생목록으로 직접 내보낼 수 있습니다.

소스 아카이브: [v2.6.2 전체 소스 패키지(빌드 스크립트, 테스트, 웹사이트 및 다국어 문서 포함)](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.6.2/asmrone-filter-v2.6.2-source-public.zip).

## 설치

1. [Chrome 웹 스토어](https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=ko) 페이지를 열고 'Chrome에 추가'를 눌러 설치를 완료합니다.
2. 설치 후 ASMR.one에 로그인하고 Works 페이지를 새로고침합니다.

## 키보드 단축키

기본 제안 조합은 `Alt + Shift + R`(목록 강제 새로고침)과 `Alt + Shift + H`(같은 소스 작품 표시/숨기기 전환)입니다. 브라우저 확장 프로그램 단축키 설정에서 변경할 수 있습니다.

## 개인정보 보호

현재 로그인된 ASMR.one 브라우저 세션으로 계정 기록을 읽으며 비밀번호를 요청하거나 저장하지 않습니다. 설정, 캐시 및 사용자 지정 재생목록은 브라우저 로컬에 저장됩니다. 실시간 모드는 ASMR.one의 평가 및 재생목록 소속 변경을 감지해 해당 작품만 갱신합니다. 재생목록 내보내기는 사용자가 직접 실행할 때만 이루어집니다.

## 공식 릴리스

설치는 [Chrome 웹 스토어](https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=ko)에서 진행하세요. GitHub Releases에는 소스 아카이브와 선택적 수동 설치 패키지를 계속 보관합니다.
