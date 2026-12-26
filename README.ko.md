# ASMR.one 작품 필터 v2.5.0

v2.4.0의 필터 처리 방식을 기반으로 한 Chrome / Edge Manifest V3 확장 프로그램입니다.

## v2.5.0 주요 변경 사항

- 중국어 간체, 영어, 일본어, 한국어가 포함된 통합 설치 패키지.
- 브라우저 언어 자동 감지 및 팝업에서 직접 언어 변경.
- 즐겨찾기, 개인 진행 기록, Marked, 재생목록의 작품 카드에 원클릭 차단 / 허용 버튼 추가.
- 개인 허용 규칙은 Rated, 진행 상태, 재생목록, RJ/VJ/BJ 자동 필터보다 우선합니다. 언제든 자동 규칙으로 복원할 수 있습니다.
- 팝업의 개인 규칙 스위치로 개인 규칙을 일시 중지할 수 있으며 저장된 규칙은 삭제되지 않습니다.
- 관리 페이지에서는 모든 작품을 표시하면서 카드별 버튼을 사용할 수 있습니다.
- 기존 상태 필터, 선택형 RJ/VJ/BJ 연동, 사용자 지정 차단 재생목록, 수동 내보내기, 캐시, 로딩 안내를 유지합니다.

## 설치

1. 통합 ZIP을 다운로드하고 압축을 풉니다.
2. chrome://extensions/ 또는 edge://extensions/를 엽니다.
3. 개발자 모드를 켜고 압축해제된 확장 프로그램 로드를 선택합니다.
4. manifest.json이 바로 들어 있는 폴더를 선택합니다.
5. ASMR.one에 로그인한 뒤 페이지를 새로고침합니다.

## 개인 차단 / 허용 규칙

규칙은 브라우저 로컬에 저장되며 현재 로그인한 계정별로 구분됩니다. 개인 허용 규칙은 자동 숨김보다 우선합니다. 팝업에서 개인 규칙을 끄면 삭제하지 않고 일시 중지합니다. 전체 삭제 버튼은 현재 계정의 개인 규칙을 지웁니다.

즐겨찾기, 개인 진행 기록, Marked, 재생목록 페이지에서는 모든 작품을 표시하고 카드별로 설정할 수 있습니다. 일반 Works 페이지에서는 기존 자동 필터가 계속 적용됩니다.

## 원클릭 배포

GitHub Actions의 Build and publish the universal extension 워크플로를 실행하거나 vX.Y.Z 태그를 push하면 GitHub Release를 만들 수 있습니다.

Chrome Web Store 최초 업로드는 Developer Dashboard에서 수동으로 항목을 생성하고 업로드해야 합니다. 이후에는 Actions secrets에 CWS_CLIENT_ID, CWS_CLIENT_SECRET, CWS_REFRESH_TOKEN, CWS_PUBLISHER_ID, CWS_EXTENSION_ID를 등록한 뒤 워크플로에서 Store 게시를 활성화하면 됩니다. 심사 제출이 즉시 게시를 의미하지는 않습니다.

## 빌드 및 검증

python build.py를 실행하세요. Manifest JSON, 네 언어 메시지, JavaScript 문법, v2.4 숨김 속성과 CSS 일치 여부, 필수 파일, ZIP CRC를 검사합니다. 정적 검사는 실제 계정의 엔드투엔드 테스트를 대신하지 않습니다.

## 개인정보

기존 ASMR.one 로그인 세션을 사용하며 비밀번호를 요청하거나 저장하지 않습니다. 개인 규칙은 chrome.storage.local, 설정과 언어 환경설정은 chrome.storage.sync에 저장됩니다. 재생목록 내보내기는 확인 후 사용자가 직접 실행하는 쓰기 작업입니다.

MIT License. 코드, 문서 및 번역은 AI 지원으로 작성되었고 프로젝트 관리자가 검토했습니다.
