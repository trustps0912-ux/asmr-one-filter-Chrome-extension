# ASMR.one 작품 필터 v2.4.1

ASMR.one 작품 목록을 필터링하는 Chrome / Edge Manifest V3 확장 프로그램입니다.

## v2.4.1 변경 사항

- **Rated, Listening, Listened, Replay, Postponed**를 각각 독립된 스위치로 분리했습니다.
- **RJ/VJ/BJ 동일 소스 에디션 연동 기능을 완전히 제거**했습니다. 작품 자체의 숫자 ID가 정확히 일치할 때만 숨기므로 같은 RJ 번호의 다른 작품이 함께 숨겨지지 않습니다.
- 즐겨찾기(`/favourites`), 재생목록 관리(`/playlists`), 재생목록 상세(`/playlist/{id}`) 페이지에서는 필터가 자동 중지되고 확장 프로그램이 숨긴 카드를 복원합니다.
- 홈페이지에 중국어·영어·일본어·한국어 FAQ와 사용 체크리스트를 추가했습니다.
- Marked는 자동으로 가져오는 진행 상태에서 제외했습니다. 전용 차단 재생목록을 사용하며 별도 스위치로 제어합니다.
- 설정 화면을 어두운 보라색 테마와 둥근 모서리로 변경하고 홈페이지, 미리보기, 문서, 릴리스 설명을 모두 업데이트했습니다.

## 주요 기능

- Rated, Listening, Listened, Replay, Postponed 독립 필터.
- 정확한 작품 ID 일치만 사용하며 RJ/VJ/BJ 소스 번호로 다른 에디션을 함께 숨기지 않습니다.
- 즐겨찾기와 재생목록 관리 페이지는 숨기기 기능에서 보호됩니다.
- 전용 차단 재생목록과 독립적인 켜기/끄기 옵션. 필요한 Marked 작품을 직접 재생목록에 추가할 수 있습니다.
- 계정 기록과 재생목록을 병렬로 읽고, 최대 4개의 API 요청으로 페이지를 묶어서 가져옵니다.
- 로딩 중 페이지 상단에 진행 상황을 표시하고 최종 필터 적용 후 DOM에서 제거하므로 빈 공간이 남지 않습니다.
- 설정과 캐시는 브라우저 로컬에 저장되며 ASMR.one 비밀번호를 요청하거나 저장하지 않습니다.

## 다운로드

- [简体中文](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.1-zh-CN.zip)
- [English](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.1-en.zip)
- [日本語](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.1-ja.zip)
- [한국어](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.1-ko.zip)

## 설치

1. 원하는 언어의 ZIP을 다운로드하고 압축을 풉니다.
2. `chrome://extensions/` 또는 `edge://extensions/`를 엽니다.
3. 개발자 모드를 켜고 압축해제된 확장 프로그램 로드를 선택합니다.
4. `manifest.json`이 바로 들어 있는 폴더를 선택합니다.
5. ASMR.one에 로그인한 후 작품 목록을 엽니다.

## Marked 대안

Marked는 자동으로 가져오는 별도 진행 상태가 아닙니다. ASMR.one에서 전용 차단 재생목록을 만들고 숨길 Marked 작품을 직접 추가하세요. 확장 프로그램에 URL 또는 ID를 입력하고 “차단 재생목록의 작품 숨기기”를 켭니다. 수동 내보내기 기능은 Rated, Marked, Listening, Listened, Replay, Postponed 기록을 선택한 재생목록에 씁니다. 전용 빈 재생목록을 사용하고 실행 전에 대상을 확인하세요.

## 매칭 방식

- 정확한 작품 ID 매칭은 선택된 계정 기록과 활성화된 재생목록의 ID만 사용합니다.
- RJ/VJ/BJ 소스 번호는 매칭에 사용하지 않습니다.
- `/favourites`, `/playlists`, `/playlist/{id}` 페이지에서는 필터가 중지됩니다.
- 설정 스위치를 바꾸면 현재 페이지를 즉시 다시 스캔합니다.

## 검증 및 제한

빌드 과정에서 JavaScript 문법, Manifest JSON, 필수 파일, ZIP 무결성을 검사합니다. 모든 실제 계정과 대규모 재생목록에 대한 엔드투엔드 테스트를 보장하지는 않습니다. ASMR.one API 또는 페이지 구조가 바뀌면 유지보수가 필요할 수 있습니다.

## 버전 기록

- **v2.4.1** — 관리 페이지 보호, 작품 ID 정확 일치만 사용, 4개 언어 FAQ/사용 체크리스트.
- **v2.3.3** — 계정/재생목록 병렬 로딩 및 페이지 상단 진행 표시.
- **v2.3.2** — 동일 소스 연동을 일시 제거하고 작품 ID 정확 일치로 변경.
- **v2.3.1** — Manifest 패키징 문제 수정 및 ZIP 루트 구조 변경.

MIT License. 자세한 내용은 [LICENSE](LICENSE)를 확인하세요.

**AI 사용 고지:** 코드 정리, 문서 및 일부 번역은 AI 도구의 도움으로 준비했으며 프로젝트 관리자가 검토·통합했습니다.
