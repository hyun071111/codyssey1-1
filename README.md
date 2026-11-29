# AI Agent에게 일 제대로 시키는 법 배우기 — 미션 1-1

자기 업무의 반복 과업("하루의 일정을 고려한 시간표 작성")을 정해 LLM 모델 3종을 비교하고, 페르소나 기반 시스템 프롬프트를 설계해 10턴 이상 대화·검증·개선한 기록 저장소입니다.

## 폴더 구조

```
.
├── README.md              # 프로젝트 개요 및 파일 안내
├── docs/
│   ├── README.md          # docs 폴더 안내
│   ├── model-comparison.md    # 모델 비교·선정 보고서
│   ├── system-design.md       # 설계 문서
│   ├── run-log.md             # 실행 로그
│   ├── unresolved.md          # 미해결 기록
│   └── bonus-3.gs             # Google Apps Script 코드 (보너스 3)
├── mission_1-1.txt        # 미션 문제지 (파일 → 텍스트로 변경)
├── bonus-3.md             # 보너스 3 실행 로그
├── 보너스과제.md          # 보너스 과제 1~2
├── gemini-time-table.png  # 보너스 2 생성 이미지
├── .env                   # API_KEY 환경변수 (git 제외)
└── .gitignore             # .env 미커밋 목록
```

## 파일 안내

| 파일 | 내용 | 미션 산출물 |
| --- | --- | --- |
| [docs/model-comparison.md](docs/model-comparison.md) | 모델 3종 비교 기준 5개, 점수·근거, 최종 선정(Gemini) | ① 모델 비교·선정 보고서 |
| [docs/system-design.md](docs/system-design.md) | 과업 정의, 페르소나, 시스템 프롬프트, v1/v2, 검증 질문 6건, 실행 로그, 미해결 | ② 설계 문서 |
| [docs/run-log.md](docs/run-log.md) | 실행 로그 전체와 작업 기록 | ③ 실행 로그 |
| [docs/unresolved.md](docs/unresolved.md) | 미해결 과업 2건 및 막힌 이유 기록 | ④ 미해결 기록 |

## 빠른 찾기 (요구사항 → 위치)

| 요구사항 | 위치 |
| --- | --- |
| 1. 과업 선정·정의 | docs/system-design.md 항목 1 |
| 2. 모델 3종 비교 | docs/model-comparison.md |
| 3. 페르소나 | docs/system-design.md 항목 2 |
| 4. 프롬프트·예시 | docs/system-design.md 항목 4-6 |
| 5. 10턴 이상 대화 | docs/run-log.md |
| 6. 환각 검증 질문 | docs/system-design.md 항목 9.3 |
| 7. 로그 지점 표시 | docs/system-design.md 항목 16 |
| 8. 프롬프트 v1/v2 | docs/system-design.md 항목 6 |
| 9. 미해결 기록 | docs/unresolved.md |
| **보너스 1** Gem 재사용 배포 | 보너스과제.md 항목 1 |
| **보너스 2** AI 응답을 시각 자료로 변환 | 보너스과제.md 항목 2, gemini-time-table.png |
| **보너스 3** Google Apps Script API 호출 | bonus-3.md, docs/bonus-3.gs |

## 사용 순서

1. 미션 내용이 궁금하면 `mission_1-1.txt` 읽기
2. 결과가 궁금하면 `docs/model-comparison.md` → `docs/system-design.md` 순으로 읽기