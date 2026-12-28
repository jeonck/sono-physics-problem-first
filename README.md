# 문제로 시작하는 일반물리 (Problem-First Physics for Sonography)

오스틴에서 초음파사(Diagnostic Medical Sonographer)를 준비하는 사람을 위한 일반물리 교재입니다.
각 단원은 공식이 아니라 **문제(초음파 검사실에서 만날 만한 상황)** 로 시작합니다.

> 드라이버 사용법부터 외우게 하지 말고 "엔진을 분해해 보라"는 문제를 먼저 주면,
> 문제를 풀기 위해 필요한 도구를 스스로 찾아 배우게 된다.

## 단원 구성 흐름
1. 문제 (상황 + 미션)
2. 이 문제를 풀려면 무엇이 필요할지 먼저 적어 보기 → 필요한 도구 확인
3. 질문 → 힌트 → 개념 펼치기 (단계별)
4. 처음 문제로 돌아가 풀이와 비교
5. 확인 문제 (객관식, 즉시 해설) · 용어표 · (확인 필요) 메모

## 범위
ACC Sonography(Traditional) 선수 과목 **PHYS 1410 Applied Physics** (PHYS 1401 또는 1402로 대체 가능)의
Spring 2026 강의 일정을 17개 단원으로, 전기·압전 효과를 확장 단원 1개로 구성했습니다.

| # | 단원 | 문제 |
|---|---|---|
| 1 | 단위와 비례 추론 | 화면의 5 MHz, 16 cm, 1540 m/s |
| 2 | 1차원 운동과 그래프 | 도플러 파형은 무엇의 그래프인가 |
| 3 | 자유낙하와 포물선 운동 | 거치대에서 떨어진 프로브 |
| 4 | 질량, 무게, 뉴턴 법칙 | 무거운 장비 밀기, 누르면 밀려오는 피부 |
| 5 | 운동량과 충격량 | 고무 매트 위였다면 |
| 6 | 일, 에너지, 일률 | 경사로로 내려오면 더 느릴까, 40 mW |
| 7 | 힘과 압력 | 정맥만 납작해지는 압박 |
| 8 | 밀도와 부력 | 직접 만든 팬텀, 뜰까 가라앉을까 |
| 9 | 열, 온도, 기체 | 초음파도 몸을 데우나요 |
| 10 | 흐르는 유체 | 좁아진 곳에서 빨라진 혈류, 4v² |
| 11 | 단순조화운동 | 결정을 한 번 치면 |
| 12 | 파동의 기본 | 3.5 MHz와 7.5 MHz |
| 13 | 음파와 거리 방정식 | 104 μs, 두꺼운 지방층 |
| 14 | 정상파와 공명 | 프로브에 적힌 5 MHz의 정체 |
| 15 | 세기, dB, 감쇠 | 간 아래쪽이 어두워요 |
| 16 | 반사, 투과, 굴절 | 젤 없이 대면 새까만 화면 |
| 17 | 도플러 효과 | 잘려서 넘어가는 스펙트럼 |
| 18 | (확장) 전기와 압전 | 100 V로 보내고 1 mV로 받기 |

## 사용
빌드가 필요 없는 정적 사이트입니다. `index.html`을 열거나 GitHub Pages(main, root)로 호스팅하면 됩니다.
진도와 메모는 브라우저 localStorage에 저장됩니다.

본문의 계산값은 `python3 tools/check.py`로 다시 계산해 볼 수 있습니다.

## 출처
- ACC Sonography Traditional Program: https://sites.austincc.edu/health/sono/apply/traditional/
- ACC PHYS 1410 syllabus (Spring 2026, one section): https://lighthouse.apps.austincc.edu/faculty/syllabus?id=541399
- ACC PHYS 1410 syllabus (Fall 2024, one section): https://lighthouse.apps.austincc.edu/faculty/syllabus?id=516407
- 자매 교재: https://github.com/jeonck/sono-anatomy1-problem-first , https://github.com/jeonck/sono-anatomy2-problem-first

개인 학습용 교재이며 초음파 장비 사용법이나 의학적 지침이 아닙니다. 값이 교재·기관마다 다르거나 원문으로 확인하지 못한 내용에는 **(확인 필요)** 를 붙였습니다.
