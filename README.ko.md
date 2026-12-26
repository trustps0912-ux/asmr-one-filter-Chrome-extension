# ASMR.one 작품 필터 v2.5.3

v2.4.0의 필터 처리 방식을 기반으로 한 Chrome / Edge Manifest V3 확장 프로그램입니다.

## v2.5.3 주요 변경 사항

- 중국어 번체, 중국어 간체, 영어, 일본어, 한국어가 포함된 통합 설치 패키지.
- 브라우저 언어 자동 감지 및 팝업에서 직접 언어 변경.
- 팝업의 ＋ 버튼으로 여러 사용자 지정 재생목록을 추가하고 각각 따로 삭제할 수 있습니다. 브라우저와 확장 프로그램을 다시 시작해도 설정이 유지됩니다.
- 저장된 재생목록을 하나의 필터 소스로 합칩니다. 새 목록이 이전 목록을 덮어쓰지 않습니다.
- 자동 숨김은 `/works` 목록에서만 실행합니다. 작품 상세, 즐겨찾기, 개인 진행 기록, 재생목록 관리 페이지는 변경하지 않습니다.
- 평가/진행 기록 변경 요청이 성공하면 필터 목록을 즉시 갱신하고, 1분 캐시 주기로도 새로고침합니다.
- **듣고 싶음(Marked)** 독립 필터를 추가했으며 기본으로 켜져 있습니다.
- 동일 원본 에디션 설정 이름을 **한 번에 표시/숨기기**로 간결하게 변경했습니다. 기존 매칭 로직은 그대로입니다.
- Listening, Listened, Replay, Postponed, 내보내기, 캐시, 로딩 기능은 유지됩니다.

## 설치

1. 통합 ZIP을 다운로드하고 압축을 풉니다.
2. chrome://extensions/ 또는 edge://extensions/를 엽니다.
3. 개발자 모드를 켜고 압축해제된 확장 프로그램 로드를 선택합니다.
4. manifest.json이 바로 들어 있는 폴더를 선택합니다.
5. ASMR.one에 로그인한 뒤 페이지를 새로고침합니다.

## 사용자 지정 재생목록

팝업에서 ASMR.one 재생목록 URL 또는 ID를 입력하고 ＋ 추가를 누르세요. 각 목록을 개별적으로 삭제할 수 있습니다. 저장된 모든 목록은 하나의 필터 소스로 합쳐지며 `chrome.storage.local`에 저장됩니다. 이전 버전의 단일 재생목록 설정도 자동으로 가져옵니다.

자동 숨김은 `/works` 목록에서만 실행하며 작품 상세, 즐겨찾기, 개인 진행 기록 및 재생목록 관리 페이지는 변경하지 않습니다.

## 원클릭 배포

GitHub Actions의 Build and publish the universal extension 워크플로를 실행하거나 vX.Y.Z 태그를 push하면 GitHub Release를 만들 수 있습니다.

Chrome Web Store 최초 업로드는 Developer Dashboard에서 수동으로 항목을 생성하고 업로드해야 합니다. 이후에는 Actions secrets에 CWS_CLIENT_ID, CWS_CLIENT_SECRET, CWS_REFRESH_TOKEN, CWS_PUBLISHER_ID, CWS_EXTENSION_ID를 등록한 뒤 워크플로에서 Store 게시를 활성화하면 됩니다. 심사 제출이 즉시 게시를 의미하지는 않습니다.

## 빌드 및 검증

python build.py를 실행하세요. Manifest JSON, 다섯 언어 메시지, JavaScript 문법, v2.4 숨김 속성과 CSS 일치 여부, 필수 파일, ZIP CRC를 검사합니다. 정적 검사는 실제 계정의 엔드투엔드 테스트를 대신하지 않습니다.

## 개인정보

기존 ASMR.one 로그인 세션을 사용하며 비밀번호를 요청하거나 저장하지 않습니다. 사용자 지정 재생목록 설정은 chrome.storage.local, 필터와 언어 설정은 chrome.storage.sync에 저장됩니다. 재생목록 내보내기는 확인 후 사용자가 직접 실행하는 쓰기 작업입니다.

MIT License. 코드, 문서 및 번역은 AI 지원으로 작성되었고 프로젝트 관리자가 검토했습니다.
