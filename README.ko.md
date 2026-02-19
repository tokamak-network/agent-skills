# Tokamak Network Agent Skills

[English](README.md) | **한국어**

[Tokamak Network](https://tokamak.network) 생태계 개발을 위한 AI 에이전트 스킬 패키지. TON 스테이킹, Thanos L2 롤업, 스마트 컨트랙트 패턴 등 도메인 특화 지식을 AI 코딩 에이전트에 제공합니다.

[Agent Skills](https://github.com/vercel-labs/skills) 명세 기반. Claude Code, Cursor, Copilot 등 27개 이상의 AI 코딩 에이전트에서 사용 가능합니다.

## 빠른 시작

```bash
# 1. 모든 Tokamak 스킬 설치
npx skills add tokamak-network/agent-skills --all -a claude-code

# 2. 핵심 규칙을 CLAUDE.md에 설치 (항상 로드, 100% 확실)
bash ~/.claude/skills/tokamak-overview/scripts/setup.sh --project
```

특정 스킬만 설치:

```bash
npx skills add tokamak-network/agent-skills --skill ton-staking -a claude-code
```

### 권장: ethskills (베이스 레이어)와 함께 사용

Tokamak 스킬은 이더리움 기본 지식을 전제로 합니다. [ethereum-wingman](https://github.com/austintgriffith/ethereum-wingman)을 베이스 레이어로 함께 설치하면 최적의 결과를 얻을 수 있습니다:

```bash
# 이더리움 베이스 레이어
npx skills add austintgriffith/ethereum-wingman -a claude-code

# Tokamak 특화 레이어
npx skills add tokamak-network/skills --all -a claude-code
```

## 스킬 목록

| 스킬 | 설명 |
|------|------|
| **tokamak-overview** | 생태계 개요 및 스킬 라우팅 — 여기서 시작 |
| **ton-staking** | TON/WTON 스테이킹, 시뇨리지, SeigManager/DepositManager |
| **tokamak-contracts** | 컨트랙트 주소, 프록시 패턴, TON/WTON 변환 |
| **thanos-l2** | Thanos L2 (OP Stack 포크) 개발 및 모노레포 탐색 |
| **zk-evm** | Tokamak zk-EVM 파이프라인: Synthesizer, QAP 컴파일러, 증명자, 검증자 |
| **private-app-channels** | ZK 증명 기반 L2 상태 채널 (채널 라이프사이클) |
| **dust-protocol** | 스텔스 전송, 프라이버시 스왑, DustPool, .tok 이름 |
| **tonstarter** | TONStarter 런치패드, TOS/sTOS/LTOS 토큰, IDO (지원 종료) |
| **cross-trade** | CrossTrade 즉시 출금 프로토콜 (준비 중) |
| **dao-governance** | DAO 안건 생성 및 거버넌스 (준비 중) |

## 아키텍처: 3-Tier 컨텍스트 로딩

스킬은 컨텍스트 효율을 극대화하도록 설계되었습니다:

```
Tier 1: SKILL.md        — 활성화 시 항상 로드 (~200줄)
                           핵심 규칙, 흔한 실수, 빠른 참조

Tier 2: references/     — 에이전트가 필요할 때만 로드
                           상세 ABI, 전체 주소 목록, 심화 가이드

Tier 3: scripts/        — 실행만 수행, 소스코드 로드 안 함
                           온체인 쿼리, 환경 체크
                           스크립트 출력만 에이전트 컨텍스트에 진입
```

단일 대형 파일 대비 컨텍스트 소비를 ~75% 절감합니다.

## 핵심 규칙

모든 Tokamak 컨트랙트에 적용되는 규칙:

- **WTON은 27 decimals** (RAY), TON은 18 decimals (WAD)
- 모든 업그레이더블 컨트랙트는 **`XxxProxy` + `XxxLogic`** 패턴
- 폐기된 레포는 `DEPRECATED-` 접두사
- npm 패키지는 `@tokamak-network/` 스코프

## 레포지토리 구조

```
skills/
├── tokamak-overview/       # 생태계 라우팅
│   └── SKILL.md
├── ton-staking/            # 스테이킹 & 시뇨리지
│   ├── SKILL.md
│   ├── references/
│   └── scripts/
├── tokamak-contracts/      # 컨트랙트 패턴 & 주소
│   ├── SKILL.md
│   ├── references/
│   └── scripts/
├── thanos-l2/              # Thanos L2 개발
│   ├── SKILL.md
│   └── references/
├── zk-evm/                 # zk-EVM 파이프라인 (Synthesizer, 증명자)
│   ├── SKILL.md
│   └── references/
├── private-app-channels/   # ZK 증명 기반 L2 상태 채널
│   ├── SKILL.md
│   └── references/
├── dust-protocol/          # 스텔스 전송 & 프라이버시 스왑
│   ├── SKILL.md
│   └── references/
├── tonstarter/             # TONStarter 런치패드 (지원 종료)
│   ├── SKILL.md
│   └── references/
├── cross-trade/            # 즉시 출금 (준비 중)
│   ├── SKILL.md
│   └── references/
└── dao-governance/         # DAO 거버넌스 (준비 중)
    ├── SKILL.md
    └── references/
```

## 기여하기

1. 스킬 디렉토리는 kebab-case로 명명하고 `SKILL.md`를 포함해야 합니다
2. `SKILL.md`는 500줄 이하로 유지
3. 상세 내용은 `references/`에 배치
4. 온체인 쿼리는 `scripts/`를 활용 (출력만 컨텍스트에 진입)
5. 흔한 실수는 WRONG/CORRECT 대비 패턴으로 작성

## 링크

- [Tokamak Network](https://tokamak.network)
- [문서](https://docs.tokamak.network)
- [GitHub](https://github.com/tokamak-network)
- [Agent Skills 명세](https://github.com/vercel-labs/skills)

## 라이선스

MIT
