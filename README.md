# 🌐 GoModo (고모도) - 일상 생활 유틸리티 포털

> **일상에 꼭 필요한 라이프 유틸리티 & 웹 도구 포털**  
> 공식 도메인: [https://www.gomodo.cloud/](https://www.gomodo.cloud/)  
> GitHub Pages(정적 호스팅)와 GitHub Actions(Serverless Cron 파이프라인)를 통해 서버 비용 **0원**으로 운영되는 오픈형 웹 플랫폼입니다.

---

## 🌐 서비스 바로가기

### 🇰🇷 한국 (14개)

- **통합 포털 홈**: [https://www.gomodo.cloud/](https://www.gomodo.cloud/)
- **퇴직금·실업급여 계산기**: [https://www.gomodo.cloud/severance/](https://www.gomodo.cloud/severance/)
- **해외주식 양도세 계산기**: [https://www.gomodo.cloud/stock-tax/](https://www.gomodo.cloud/stock-tax/)
- **연봉 실수령액 계산기**: [https://www.gomodo.cloud/salary/](https://www.gomodo.cloud/salary/)
- **실시간 월급 타이머**: [https://www.gomodo.cloud/salary-timer/](https://www.gomodo.cloud/salary-timer/)
- **스튜피드 소비 판독기**: [https://www.gomodo.cloud/stupid-cost/](https://www.gomodo.cloud/stupid-cost/)
- **결혼식 축의금 판독기**: [https://www.gomodo.cloud/wedding-gift/](https://www.gomodo.cloud/wedding-gift/)
- **수면 골든타임 계산기**: [https://www.gomodo.cloud/sleep/](https://www.gomodo.cloud/sleep/)
- **적립식 복리 계산기**: [https://www.gomodo.cloud/compound/](https://www.gomodo.cloud/compound/)
- **예·적금 이자 계산기**: [https://www.gomodo.cloud/interest/](https://www.gomodo.cloud/interest/)
- **부동산 중개보수 계산기**: [https://www.gomodo.cloud/real-estate/](https://www.gomodo.cloud/real-estate/)
- **달러로 본 자산 가치 계산기**: [https://www.gomodo.cloud/dollar-value/](https://www.gomodo.cloud/dollar-value/)
- **로또 명당 번호 분석기**: [https://www.gomodo.cloud/lottery/](https://www.gomodo.cloud/lottery/)
- **만 나이·띠 계산기**: [https://www.gomodo.cloud/age/](https://www.gomodo.cloud/age/)
- **D-Day·기념일 계산기**: [https://www.gomodo.cloud/dday/](https://www.gomodo.cloud/dday/)

### 🇯🇵 일본 (4개)

- **홈**: [https://www.gomodo.cloud/ja/](https://www.gomodo.cloud/ja/)
- **消費税・軽減税率計算機**: [https://www.gomodo.cloud/ja/tax/](https://www.gomodo.cloud/ja/tax/)
- **飲み会・割り勘計算機**: [https://www.gomodo.cloud/ja/warikan/](https://www.gomodo.cloud/ja/warikan/)
- **和暦・西暦・満年齢計算機**: [https://www.gomodo.cloud/ja/age/](https://www.gomodo.cloud/ja/age/)
- **ロト6・ロト7 吉日カレンダー**: [https://www.gomodo.cloud/ja/lottery/](https://www.gomodo.cloud/ja/lottery/)

### 🇺🇸 미국 (5개)

- **홈**: [https://www.gomodo.cloud/en/](https://www.gomodo.cloud/en/)
- **Compound Interest & Investment Calculator**: [https://www.gomodo.cloud/en/compound/](https://www.gomodo.cloud/en/compound/)
- **Mortgage & PITI Calculator**: [https://www.gomodo.cloud/en/mortgage/](https://www.gomodo.cloud/en/mortgage/)
- **Powerball Tax Calculator**: [https://www.gomodo.cloud/en/lottery/](https://www.gomodo.cloud/en/lottery/)
- **Restaurant Tip & Split Bill**: [https://www.gomodo.cloud/en/tip/](https://www.gomodo.cloud/en/tip/)
- **Everyday Unit Converter**: [https://www.gomodo.cloud/en/converter/](https://www.gomodo.cloud/en/converter/)

---

## 🛠️ 제공 도구 라인업

> 도구 목록의 기준은 [`shared/tools.json`](./shared/tools.json)입니다. 도구를 추가하거나 바꾸면 이 표도 함께 갱신해 주세요.

### 🇰🇷 한국 (14개)

| 도구명 | 디렉터리 | 상태 | 주요 기능 |
| :--- | :--- | :---: | :--- |
| **퇴직금·실업급여 계산기** | [`/severance/`](./severance/) | **운영 중** | 법정 퇴직금·퇴직소득세 세후 실수령액, 실업급여 수급 자격 자가진단, 지급일수·총 수령액 모의계산 |
| **해외주식 양도세 계산기** | [`/stock-tax/`](./stock-tax/) | **운영 중** | 복수 증권사 합산 양도소득세(22%), 250만 원 공제 맞춤 손익통산 역산, 미국 증시 T+1 결제 연말 마감 카운트다운, 배당금 건보료 피부양자 진단 |
| **연봉 실수령액 계산기** | [`/salary/`](./salary/) | **운영 중** | 4대보험·근로소득 간이세액표 기반 실수령액, 연봉별 조견표, 부양가족 수·비과세 식대 반영 |
| **실시간 월급 타이머** | [`/salary-timer/`](./salary-timer/) | **운영 중** | 출근 후 번 돈 실시간 카운트업, 화장실 재테크, 회의 인건비, 퇴근 타이머 |
| **스튜피드 소비 판독기** | [`/stupid-cost/`](./stupid-cost/) | **운영 중** | 물건 가격을 국밥·치킨·커피로 환산, 시급 기준 노동시간, 30년 뒤 S&P500 복리 기회비용 |
| **결혼식 축의금 판독기** | [`/wedding-gift/`](./wedding-gift/) | **운영 중** | 친밀도·예식장·참석 여부별 적정 축의금, 신랑·신부 식대 손익, 모바일 청첩장 축하 문구 |
| **수면 골든타임 계산기** | [`/sleep/`](./sleep/) | **운영 중** | 90분 수면 사이클 기반 취침·기상 시간, 카페인 잔류량 및 커피 마감 시간 |
| **적립식 복리 계산기** | [`/compound/`](./compound/) | **운영 중** | 적립식 투자 미래 자산, 72의 법칙, 물가 반영 실질구매력, 파이어(FIRE) 4% 은퇴 생활비 |
| **예·적금 이자 계산기** | [`/interest/`](./interest/) | **운영 중** | 정기예금·적금 단리/복리 계산, 15.4% 일반과세, 9.5% 세금우대, 비과세종합저축 절세 비교, 월별 납입 스케줄표 |
| **부동산 중개보수 계산기** | [`/real-estate/`](./real-estate/) | **운영 중** | 매매·전세·월세 중개보수 상한 요율, 주택 취득세 및 생애최초 감면 |
| **달러로 본 자산 가치 계산기** | [`/dollar-value/`](./dollar-value/) | **운영 중** | 한국은행 원/달러 종가로 아파트·금·연봉의 원화 상승률과 달러 기준 상승률 비교 |
| **로또 명당 번호 분석기** | [`/lottery/`](./lottery/) | **운영 중** | 1·2등 실시간 당첨금, 사주 오행 5게임 추천, 통계 필터 번호 생성기, 실수령액 세금 계산기 (50대 시니어 가독성 최적화) |
| **만 나이·띠 계산기** | [`/age/`](./age/) | **운영 중** | 개정 법적 만 나이, 연 나이, 세는 나이 및 12간지 띠·색상·육십갑자, 생애 주기별 복지 혜택 & 국민연금 개시 연령 안내 |
| **D-Day·기념일 계산기** | [`/dday/`](./dday/) | **운영 중** | 한국천문연구원 음양력 정밀 변환, 부모님 음력 생신·제사일 3개년 양력 조회, 환갑·칠순·팔순 수연 나이 계산 |

### 🇯🇵 일본 (4개)

| 도구명 | 디렉터리 | 상태 | 주요 기능 |
| :--- | :--- | :---: | :--- |
| **消費税・軽減税率計算機** | [`/ja/tax/`](./ja/tax/) | **운영 중** | 세금 포함·별도 가격 상호 변환, 표준 10%·경감 8% 비교, 인보이스 경과조치 공제, 단수 처리 |
| **飲み会・割り勘計算機** | [`/ja/warikan/`](./ja/warikan/) | **운영 중** | 상사·선배 차등 배분, 비음주자 할인, 100엔·500엔 단위 조정, LINE 정산 문구 작성 |
| **和暦・西暦・満年齢計算機** | [`/ja/age/`](./ja/age/) | **운영 중** | 서력·일본 연호 상호 변환, 만 나이·간지, 이력서용 입학·졸업 연도 조견표 |
| **ロト6・ロト7 吉日カレンダー** | [`/ja/lottery/`](./ja/lottery/) | **운영 중** | 일립만배일·천사일·대안 등 복권 길일 달력, 로또6·로또7·미니로또 통계 번호 생성 |

### 🇺🇸 미국 (5개)

| 도구명 | 디렉터리 | 상태 | 주요 기능 |
| :--- | :--- | :---: | :--- |
| **Compound Interest & Investment Calculator** | [`/en/compound/`](./en/compound/) | **운영 중** | 월 적립 복리, 72의 법칙, 물가 반영 구매력, 401(k)/Roth IRA 세금 옵션, FIRE 4% 규칙 |
| **Mortgage & PITI Calculator** | [`/en/mortgage/`](./en/mortgage/) | **운영 중** | FRED 30년 고정금리 연동, PITI(원금·이자·재산세·보험)·PMI 월 납입액, 30년 상환 스케줄 |
| **Powerball Tax Calculator** | [`/en/lottery/`](./en/lottery/) | **운영 중** | 파워볼·메가밀리언 연방세 및 50개 주 세금 공제 후 수령액, 일시금과 30년 연금 비교 |
| **Restaurant Tip & Split Bill** | [`/en/tip/`](./en/tip/) | **운영 중** | 15~25% 팁 프리셋, 세전 기준 팁, 인원별 분할·반올림, 영수증 문구 복사 |
| **Everyday Unit Converter** | [`/en/converter/`](./en/converter/) | **운영 중** | 파운드·마일·화씨·갤런과 미터법 양방향 변환, 요리 계량 단위 변환 |

---

## 📂 저장소 전체 구조 (Repository Tree)

```text
useful/
├── CNAME                        # 공식 커스텀 도메인 (www.gomodo.cloud)
├── index.html                   # GoModo 통합 도구 모음 포털 메인 페이지
├── ads.txt                      # Google AdSense 루트 인증 파일
├── README.md                    # 본 문서 (전체 저장소 가이드)
│
├── lottery/                     # 사주 로또 6/45 분석기
│   ├── index.html               # 50대 최적화 로또 웹 애플리케이션
│   ├── manifest.json            # PWA 웹 앱 매니페스트
│   ├── sw.js                    # 오프라인 캐싱 서비스 워커
│   ├── data/
│   │   └── latest.json          # 최신 회차 당첨 데이터 (JSON)
│   └── README.md                # 로또 도구 전용 상세 사양서
│
├── age/                         # 만 나이 & 띠·천간지지 계산기
│   ├── index.html               # 만 나이, 띠, 연령별 복지 혜택 웹 애플리케이션
│   ├── manifest.json            # PWA 웹 앱 매니페스트
│   └── sw.js                    # 오프라인 캐싱 서비스 워커
│
├── interest/                    # 예·적금 만기 이자 & 실수령액 계산기
│   ├── index.html               # 단리/복리, 과세 비교 웹 애플리케이션
│   ├── manifest.json            # PWA 웹 앱 매니페스트
│   └── sw.js                    # 오프라인 캐싱 서비스 워커
│
├── dday/                        # D-Day 및 음력·양력 변환기
│   ├── index.html               # 음양력, 부모님 생신/제사일, 칠순 계산기
│   ├── korean-lunar-calendar.min.js # 한국천문연구원 음양력 엔진
│   ├── manifest.json            # PWA 웹 앱 매니페스트
│   └── sw.js                    # 오프라인 캐싱 서비스 워커
│
├── severance/                   # 퇴직금·실업급여 계산기
├── stock-tax/                   # 해외주식 양도세 계산기
├── salary/                      # 연봉 실수령액 계산기
├── salary-timer/                # 실시간 월급 타이머
├── stupid-cost/                 # 스튜피드 소비 판독기
├── wedding-gift/                # 결혼식 축의금 판독기
├── sleep/                       # 수면 골든타임 계산기
├── compound/                    # 적립식 복리 계산기
├── real-estate/                 # 부동산 중개보수 계산기
├── dollar-value/                # 달러로 본 자산 가치 계산기
│
├── ja/                          # 일본 버전 (홈, about/terms/privacy 포함)
│   ├── tax/                     # 消費税・軽減税率計算機
│   ├── warikan/                 # 飲み会・割り勘計算機
│   ├── age/                     # 和暦・西暦・満年齢計算機
│   └── lottery/                 # ロト6・ロト7 吉日カレンダー
│
├── en/                          # 미국 버전 (홈, about/terms/privacy 포함)
│   ├── compound/                # Compound Interest & Investment Calculator
│   ├── mortgage/                # Mortgage & PITI Calculator
│   ├── lottery/                 # Powerball Tax Calculator
│   ├── tip/                     # Restaurant Tip & Split Bill
│   └── converter/               # Everyday Unit Converter
│
├── about/                       # GoModo 서비스 소개 및 문의 (About & Contact)
├── terms/                       # 이용약관 및 면책조항 (Terms of Service)
├── privacy/                     # 개인정보처리방침 (Google AdSense 쿠키 고지)
│
├── scripts/
│   └── fetch-lotto.js           # 동행복권 API 호출 및 lottery/data 갱신 크롤러
│
└── .github/workflows/
    └── update-lotto.yml         # 매주 토요일 21:15, 21:45 KST 자동 크론잡
```

---

## 🚀 배포 및 자동화

1. **GitHub Pages 배포**:
   - `Settings` > `Pages` > `Source: Deploy from a branch` (`main` / `root`)
2. **백그라운드 데이터 수집 (GitHub Actions)**:
   - 매주 토요일 저녁 21:15, 21:45 KST에 `.github/workflows/update-lotto.yml`이 자동 실행되어 동행복권 공식 API 데이터를 `lottery/data/latest.json`에 최신으로 반영합니다.
   - 로컬 테스트 명령어:
     ```bash
     node scripts/fetch-lotto.js
     ```

---

## 📜 라이선스 및 유의사항
- 본 프로젝트는 일상 편의를 위한 무료 오픈소스 웹 유틸리티 모음입니다.
- 복권 관련 콘텐츠는 건전한 오락 목적의 참고용 서비스입니다.
