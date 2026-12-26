# ASMR.one 작품 필터 v2.3.1

ASMR.one 작품 목록을 필터링하는 Chrome / Edge Manifest V3 확장 프로그램입니다.

## v2.3.1 패키징 수정
v2.3.0에서는 생성된 `manifest.json` 끝에 문자 그대로의 백슬래시+n 문자가 붙어 Chrome/Edge가 확장 프로그램을 불러오지 못했습니다. 이번 버전은 패키징 전에 Manifest를 JSON으로 검증하고 ZIP 내부의 Manifest도 다시 파싱합니다. ZIP 파일은 확장 프로그램 파일이 루트에 배치되므로 압축을 푼 뒤 `manifest.json`이 바로 보이는 폴더를 선택하세요.

## 기능
- Rated, Marked, Listening, Listened, Replay, Postponed 등 계정 평가 또는 진행 기록이 있는 작품 숨기기.
- 동일 RJ/VJ/BJ 소스 코드의 다른 언어판이나 에디션도 함께 숨기기.
- 로컬 캐시 우선 필터링으로 반복적인 계정 기록 로딩 시간 단축.
- Marked 기록이 완전하지 않을 때 전용 차단 재생목록을 대안으로 사용.
- 재생목록 내보내기는 사용자가 직접 실행하며 페이지 로드시 자동으로 기록하지 않음.

## 설치
1. [한국어 v2.3.1 ZIP](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.3.1/asmrone-filter-v2.3.1-ko.zip)을 다운로드하고 압축을 풉니다.
2. 압축 해제 폴더 바로 안에 `manifest.json`이 있는지 확인합니다.
3. chrome://extensions/ 또는 edge://extensions/를 엽니다.
4. 개발자 모드를 켜고 압축해제된 확장 프로그램을 로드한 뒤 해당 폴더를 선택합니다.
5. ASMR.one에 로그인한 뒤 작품 목록 페이지를 엽니다.

## Marked 우회 방법
ASMR.one에서 Filter Blacklist 같은 전용 재생목록을 만들고 URL 또는 ID를 확장 프로그램에 입력한 뒤 저장 후 재생목록 읽기를 누릅니다. 계정 기록을 재생목록에 채우려면 평가/전체 진행 기록 내보내기를 직접 실행하세요. 선택한 재생목록에 쓰기 작업을 하므로 전용 빈 목록을 사용하고 실행 전에 대상을 확인하세요.

## 권한 및 개인정보
`storage`는 설정 및 로컬 필터 캐시 저장에 사용됩니다. ASMR.one API 호스트 권한은 계정 기록과 재생목록 내용 읽기에 사용됩니다. 비밀번호를 요청하거나 저장하지 않고 기존 로그인 세션을 로컬에서 재사용합니다. 공개 또는 링크 공개 재생목록은 다른 사람이 볼 수 있으므로 개인정보가 중요하면 비공개로 설정하세요.

## 검증 및 제한
빌드 스크립트는 JavaScript 문법, Manifest JSON, 필수 파일, ZIP 무결성을 검사합니다. 모든 실제 계정에서의 엔드투엔드 테스트를 의미하지는 않습니다. ASMR.one API 또는 페이지 구조가 변경되면 유지보수가 필요할 수 있습니다.

## 라이선스
MIT License. 자세한 내용은 LICENSE를 확인하세요.

**AI 사용 고지:** 코드 정리, 문서 작성 및 일부 번역은 AI 도구의 도움을 받아 진행했습니다. 프로젝트 유지관리자가 검토·통합한 후 배포합니다.
