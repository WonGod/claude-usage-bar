claude-usage-bar
Claude Code 입력창 위에 사용량을 한 줄로 보여주는 플러그인입니다 (플러그인 이름: `usage-bar-claude`).
```
컨텍스트 [██████░░░░] 61%  │  5시간 [███░░░░░░░] 23%  │  주간 [█░░░░░░░░░] 8%
```
컨텍스트: 현재 대화가 컨텍스트 창을 얼마나 채웠는지
5시간 / 주간: 구독 사용 한도를 얼마나 썼는지 (응답이 한도 정보를 줄 때 채워짐)
색: 60% 미만 초록, 60~85% 노랑, 85% 이상 빨강
설치
데스크톱 앱: 입력창 옆 + → Plugins → Add marketplace에 `WonGod/claude-usage-bar` 입력 → Add plugin에서 `usage-bar-claude` 추가.
터미널 세션:
```
/plugin install usage-bar-claude --marketplace WonGod/claude-usage-bar
```
셸:
```
claude plugin install usage-bar-claude --marketplace WonGod/claude-usage-bar
```
