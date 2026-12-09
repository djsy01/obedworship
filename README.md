# 📘 – OBED Worship 웹사이트

> OBED Worship 공식 홈페이지 프로젝트

---

## ✨ 프로젝트 개요

| 항목           | 내용                                                   |
| -------------- | ------------------------------------------------------ |
| 🎯 목표        | OBED Worship 홍보 및 정보 제공 웹사이트                |
| 🧑‍🤝‍🧑 대상 사용자 | OBED Worship에 관심있는 모든 사람 (청소년, 청년, 장년) |
| 📅 개발 기간   | 2025.11 ~ 진행 중                                      |
| 🚀 배포        | 운영 중 — [obedworship.inho.pe.kr](https://obedworship.inho.pe.kr) |

---

## 🧑‍💻 팀 구성

| 이름   | 역할               | GitHub                            | 비고               |
| ------ | ------------------ | --------------------------------- | ------------------ |
| 김승훈 | Back-End, Security | [Siya](https://github.com/SIya45) | API 개발, 보안설계 |
| 엄인호 | Front-End, DB      | [Inho](https://github.com/djsy01) | UI/UX, DB 설계     |

---

## 🧩 핵심 기능

### 📄 페이지

- **Home** - 메인 페이지 (히어로 섹션, 주요 기능 소개)
- **Vision** - 비전 소개 및 팀원 필터링 (All/Leader/Worship/Step)
- **집회 안내** - 집회 목록 및 상세 정보 (안내/갤러리/악보 탭)
- **악보** - 자작곡/편곡 악보 검색 및 다운로드
- **집회 신청** - 집회 신청 시스템 (예정)
- **마이페이지** - 사용자 대시보드 및 신청 내역 관리
- **오시는 길** - 구글맵 임베드 및 길찾기
- **Q&A** - 질문 게시판 (관리자 답변 기능)

### 🔐 인증 시스템

- 로그인 / 회원가입 (이메일 인증)
- 아이디 찾기 / 비밀번호 재설정
- 3개 역할 기반 권한 분리
  - `admin` = 콘텐츠 및 회원 권한 관리, `operator` = 콘텐츠 관리
  - `user` = 일반 권한

> **인증**: 운영 환경은 `server/`의 JWT 인증을 사용합니다. 권한 변경은 admin이 관리 화면(`PATCH /admin/users/:id/role`)에서 하며, admin 권한은 변경할 수 없습니다.
>
> **로컬 개발 전용 Mock 로그인**: `npm run dev`(Vite 개발 모드)에서만 `admin@obed.com`, `operator@obed.com` Mock 계정이 동작합니다(`client/src/composables/auth-session.ts`). 프로덕션 빌드에서는 비활성화되며 운영 DB에는 해당 계정이 없습니다.

### ⚙️ 관리자 기능

- 집회 추가/수정/삭제
- 영상/사진/악보 업로드 및 관리
- 악보 추가/수정/삭제
- Q&A 답변 작성 및 수정
- 멤버 관리 (추가/수정/삭제)
- 회원 권한 관리 (user ↔ operator, admin 전용)
- 자산 관리 (로고, 홈 이미지, 음악 등)

### 🎨 UI/UX

- 모바일 반응형 디자인 (900px/768px/480px 브레이크포인트)
- 햄버거 메뉴 (모바일)
- 오디오 플레이어 (헤더 통합)
- 라이트박스 (사진 갤러리)
- PDF 미리보기 모달

---

## 🛠️ 기술 스택

> 자세한 내용은 문서를 눌러 각 항목의 세부사항을 확인할 수 있습니다

| 항목 | 기술 |
| --- | --- |
| [Front-End](./client/README.md) | Vue 3 + TypeScript + Vite |
| [Back-End](./server/README.md) | Node.js + Express (`server/`, 운영 백엔드) |
| [Database](./docs/ORACLE_DEPLOYMENT.md) | MySQL (Oracle Cloud 자체 호스팅) |
| Storage | DB `files` 테이블 (2026-08-13부터, 디스크/GCS에서 전환) |
| Hosting | 프론트 Vercel, API Oracle Cloud (PM2 + Nginx + Let's Encrypt) |
| CI | GitHub Actions — 빌드, 60줄 제한, Vue 타입, MySQL 권한 테스트 |
| [API 명세](./api/README.md) | 도메인별 엔드포인트 문서 |
| [Plans](./docs/plans.md) | 월별 개발 계획 |

### ⚠️ 백엔드 관련 참고사항

- **운영 백엔드는 Node.js로 `server/app.js`를 실행합니다.** Express, `mysql2`, `bcrypt`, `jsonwebtoken`을 사용합니다. `test-server/`(NestJS)는 인호가 API 명세 검증용으로 만든 별도 구현체이며 배포 대상이 아닙니다.
- DB는 기존 Railway MySQL에서 Oracle Cloud 인스턴스의 자체 호스팅 MySQL로 이전했습니다. 데이터(멤버/집회기록 등)와 업로드 파일 실물 모두 이관 완료했습니다. `server/`도 같은 DB(`obedworship`)에 연결하면 됩니다 — 자세한 내용은 [docs/ORACLE_DEPLOYMENT.md](./docs/ORACLE_DEPLOYMENT.md) 참고.
- 운영 백엔드는 업로드 파일을 MySQL의 `files` 테이블에 저장하고 `/files/:id`로 제공합니다.
- `test-server/`, `server/.env`는 `.gitignore`에 등록돼 있어 이 저장소에는 커밋되지 않습니다.
- `test-server`의 ORM은 Prisma, `server/`는 `mysql2` raw query를 사용합니다.

---

## 📂 디렉토리 구조

```text
obedworship/
├── api/              # API 명세 (도메인별 .md)
├── client/           # 프론트엔드 (Vue 3 + TypeScript)
│   ├── src/
│   │   ├── api/          # API 클라이언트
│   │   ├── assets/       # 이미지, 음악, 아이콘
│   │   ├── components/   # 재사용 컴포넌트
│   │   ├── composables/  # Composition API
│   │   ├── layouts/      # 레이아웃
│   │   ├── router/       # Vue Router
│   │   ├── styles/       # CSS 파일
│   │   └── views/        # 페이지 컴포넌트
│   └── README.md
│
├── server/           # 운영 백엔드 (Express)
│   ├── app.js        # 라우트 마운트
│   ├── routes/       # 도메인별 핸들러
│   └── config/db.js  # MySQL 풀
│
├── database/         # 데이터베이스 문서
│   ├── database.md   # DB 전체 설명
│   ├── MySQL.md      # MySQL 테이블 상세
│   ├── Redis.md      # Redis 구조 (인증용)
│   └── migrations/   # 운영 DB 변경 SQL
│
├── docs/             # 개발 계획 및 문서
│   ├── plans.md
│   ├── 25.11_plan.md
│   ├── 25.12_plan.md
│   ├── 26.01_plan.md
│   └── ...
│
├── scripts/check.mjs # npm test (빌드·줄 수·타입 검사)
└── README.md         # 프로젝트 메인 문서
```

---

## 🚀 Quick Start

### Front-End

```bash
cd client
npm ci
npm run dev
```

### Back-End

```bash
cd server
npm ci
npm start
```

> `server/.env`에 `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`, `JWT_SECRET`, `CORS_ORIGIN`, `PORT`, `RESEND_API_KEY`, `EMAIL_FROM`을 설정하고, 필요 시 `DB_SOCKET`을 설정합니다. `.env`는 git에 커밋되지 않습니다.

### 검사

```bash
npm --prefix client ci
npm test                  # 빌드, 변경 파일 60줄 제한, Vue 타입 검사
npm --prefix server test  # 권한·파일 테스트 (MySQL 통합 테스트는 OBED_TEST_DB_PORT 필요)
```

#### (참고) test-server — 인호 개인 테스트용, 배포 대상 아님

```bash
cd test-server
npm install
npx prisma generate
npm run start:dev
```

> `test-server/`는 git에 커밋되지 않는 폴더입니다(`.gitignore`). 로컬에 없다면 인호에게 요청하세요.

### Database

- Oracle Cloud 인스턴스에 자체 호스팅한 MySQL 사용
- `server/`는 `DB_HOST`/`DB_USER`/`DB_PASS`/`DB_NAME`/`DB_PORT` 및 선택 항목 `DB_SOCKET`을 사용하고, `test-server`는 `DATABASE_URL` 환경변수로 접속
- 선택 항목인 `DB_SOCKET`에 경로(예: `/var/run/mysqld/mysqld.sock`)를 지정하면 서버는 `DB_HOST`와 `DB_PORT` 대신 유닉스 소켓으로 접속해 MySQL 재시작 후 인증 실패를 방지합니다.
- 로컬 개발 시 SSH 터널링 필요: [docs/ORACLE_DEPLOYMENT.md](./docs/ORACLE_DEPLOYMENT.md) 참고

---

## 📊 데이터베이스 구조

### MySQL 테이블 (18개)

- **집회** (5개): worship_logs, worship_songs, worship_videos, worship_photos, worship_scores
- **집회 신청** (2개): tickets, ticket_applications
- **악보** (2개): scores, score_downloads
- **멤버** (5개): members, member_teams, member_roles, member_worship_positions, member_step_positions
- **Q&A** (1개): qna
- **사용자** (1개): users
- **자산** (1개): assets
- **파일** (1개): files — 업로드 파일 바이너리 저장 (2026-08-13 추가, [docs/ORACLE_DEPLOYMENT.md](./docs/ORACLE_DEPLOYMENT.md) 참고)

### Redis (예정)

- 사용자 인증 및 세션 관리
- userId 기반으로 MySQL과 연동

자세한 내용은 [database/database.md](./database/database.md) 참조

---

## 🎯 개발 현황

### ✅ 프론트엔드 완료 (인호 담당)

- [x] 모든 페이지 UI/UX 구현
- [x] 모바일 반응형 디자인
- [x] 관리자 기능 UI
- [x] 필터링 및 검색 기능
- [x] 페이지네이션
- [x] 라이트박스 및 모달
- [x] 3개 역할 체계 구현 (admin/operator/user)
- [x] 탭 가시성 로직 (영상/사진/악보 조건부 표시)
- [x] 마이페이지 UI
- [x] 집회 신청 UI
- [x] 개발 모드 전용 Mock 인증

### ✅ 데이터베이스 완료 (인호 담당)

- [x] MySQL 테이블 설계 (18개 테이블)
- [x] 테이블 관계 정의 (CASCADE 설정)
- [x] 인덱스 최적화
- [x] Oracle Cloud 자체 호스팅 MySQL 환경 구축 (Railway에서 이전)
- [x] 업로드 파일 DB 저장 구조 설계 및 실물 파일 마이그레이션

### ✅ 백엔드 완료 (승훈 담당)

- [x] `server/`(Express) 라우터 구현 (auth, members, assets, worship 등 전체 도메인)
- [x] JWT 기반 인증, admin/operator 권한 분리 및 회원 권한 관리
- [x] 프론트엔드 API 연동
- [x] Oracle DB(`obedworship`) 연결 및 업로드 파일 DB 저장(`/files/:id`)

### ✅ 배포 (2026-11-27 기준 `master` #27 반영)

- [x] 프론트엔드 Vercel 배포 ([obedworship.inho.pe.kr](https://obedworship.inho.pe.kr))
- [x] API 서버 Oracle Cloud 배포 (PM2 `obed-server`, Nginx HTTPS 리버스 프록시)
- [x] 운영 DB `users.role` operator 마이그레이션 적용 (`database/migrations/2026-11-27_add_operator_role.sql`)
- [x] GitHub Actions CI (PR·push마다 빌드, 줄 수, 타입, MySQL 권한 테스트)

### 📝 다음 작업

- [ ] `/admin/users` API 명세 추가
- [ ] `server/.env.example` 추가
- [ ] 배포·롤백 절차 문서화

---

## 👥 협업 가이드

### 인호 담당 영역

- `client/` - 프론트엔드 전체 코드
- `database/` - 데이터베이스 스키마 설계
- `docs/` - 개발 문서 및 계획
- 인프라 (Oracle Cloud, Vercel)

### 승훈 담당 영역

- 실제 프로덕션 백엔드 API 개발
- 인증/보안 시스템 구현

### 공유 리소스

- `database/MySQL.md` - 테이블 스키마 (참고용)
- `client/src/api/` - 프론트엔드 API 호출부
- `api/*.md` - 엔드포인트 명세 (운영 동작은 `server/routes/` 기준으로 확인)

### 작업 규칙

- `dev`에서 작업 브랜치 → PR → `dev` → 릴리스 PR → `master`
- 커밋 접두사 `feat:` / `fix:` / `docs:` + 한국어 요약
- 새로 만들거나 수정한 코드 파일은 60줄 이하, 변경 후 `npm test` 실행 (자세한 내용은 [AGENTS.md](./AGENTS.md))
- 운영 DB 스키마 변경은 `database/migrations/`에 SQL로 남기고 서버 배포 전에 적용

---

## 🔒 라이선스

Copyright [2025] [djsy01]

All Rights Reserved.

본 저작물의 복제, 수정, 배포 또는 어떠한 형태의 사용도 저작권자의 명시적인 사전 허가 없이는 엄격히 금지됩니다.

---

## 📞 문의

- GitHub Issues: 이슈 등록을 통한 문의
- Email: (추가 예정)
