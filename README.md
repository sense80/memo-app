# 메모 앱

Next.js, Prisma, SQLite를 사용한 간단하고 아름다운 메모 애플리케이션입니다.

## 주요 기능

- ✅ 회원가입 및 로그인
- ✅ 로그아웃
- ✅ 메모 생성, 읽기, 수정, 삭제 (CRUD)
- ✅ 사용자별 메모 관리
- ✅ 모던한 UI (shadcn/ui soft-pop 테마)

## 기술 스택

- **Frontend**: Next.js 15, React 18, TypeScript
- **UI**: Tailwind CSS, shadcn/ui (soft-pop 테마)
- **Backend**: Next.js API Routes
- **Database**: SQLite
- **ORM**: Prisma
- **Authentication**: JWT (Jose)

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key-change-this-in-production"
```

> ⚠️ 프로덕션 환경에서는 반드시 `JWT_SECRET`을 안전한 랜덤 문자열로 변경하세요.

### 3. 데이터베이스 설정

Prisma 마이그레이션을 실행하여 데이터베이스를 생성합니다:

```bash
npx prisma migrate dev --name init
```

또는 Prisma 클라이언트만 생성하려면:

```bash
npx prisma generate
```

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 앱을 확인하세요.

## 프로젝트 구조

```
memo-app/
├── app/
│   ├── api/
│   │   ├── auth/          # 인증 API (회원가입, 로그인, 로그아웃)
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   ├── logout/
│   │   │   └── me/
│   │   └── memos/         # 메모 CRUD API
│   │       ├── route.ts
│   │       └── [id]/
│   ├── login/             # 로그인 페이지
│   ├── signup/            # 회원가입 페이지
│   ├── globals.css        # 글로벌 스타일 (soft-pop 테마)
│   ├── layout.tsx
│   └── page.tsx           # 메인 메모 앱 페이지
├── components/
│   └── ui/                # shadcn/ui 컴포넌트
├── lib/
│   ├── auth.ts            # 인증 유틸리티
│   ├── prisma.ts          # Prisma 클라이언트
│   └── utils.ts           # 공통 유틸리티
├── prisma/
│   └── schema.prisma      # 데이터베이스 스키마
└── package.json
```

## 사용 방법

1. **회원가입**: 앱을 처음 실행하면 회원가입 페이지로 이동하여 계정을 만드세요.
2. **로그인**: 이메일과 비밀번호로 로그인하세요.
3. **메모 작성**: 왼쪽 폼에서 제목과 내용을 입력하고 "만들기" 버튼을 클릭하세요.
4. **메모 수정**: 메모 카드의 연필 아이콘을 클릭하여 수정하세요.
5. **메모 삭제**: 메모 카드의 휴지통 아이콘을 클릭하여 삭제하세요.

## 데이터베이스 스키마

### User 모델
- id: 사용자 고유 ID
- email: 이메일 (고유)
- password: 해시된 비밀번호
- name: 사용자 이름
- createdAt: 생성 일시
- updatedAt: 수정 일시

### Memo 모델
- id: 메모 고유 ID
- title: 메모 제목
- content: 메모 내용
- userId: 작성자 ID (User와 관계)
- createdAt: 생성 일시
- updatedAt: 수정 일시

## 보안

- 비밀번호는 bcrypt를 사용하여 해싱됩니다.
- JWT 토큰은 HttpOnly 쿠키에 저장되어 XSS 공격을 방지합니다.
- 모든 메모 API는 인증된 사용자만 접근할 수 있습니다.
- 사용자는 자신의 메모만 수정/삭제할 수 있습니다.

## 라이선스

MIT

