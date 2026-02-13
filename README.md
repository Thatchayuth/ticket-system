# 🎫 LINE Ticket System

ระบบแจ้งปัญหา (Ticket) ผ่าน LINE แบบ Realtime

## 🏗️ Tech Stack

- **Frontend:** Angular 19 Standalone + Bootstrap 5
- **Backend:** NestJS 10
- **ORM:** Prisma
- **Database:** SQL Server 2014+
- **Realtime:** Socket.IO
- **Integration:** LINE Messaging API

## 📁 Project Structure

```
ticket-system/
├── backend/          # NestJS API Server
│   ├── src/
│   │   ├── common/   # Guards, Filters, Decorators
│   │   ├── modules/  # Feature Modules
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── tickets/
│   │   │   ├── categories/
│   │   │   └── line/
│   │   ├── gateways/ # WebSocket Gateways
│   │   └── prisma/   # Database Service
│   └── prisma/       # Schema & Migrations
│
└── frontend/         # Angular App
    └── src/app/
        ├── core/     # Services, Guards, Interceptors
        ├── shared/   # Shared Components, Pipes
        ├── features/ # Feature Modules
        │   ├── auth/
        │   ├── admin/
        │   ├── dashboard/
        │   └── reports/
        └── layout/   # Layout Components
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- SQL Server 2014+
- LINE Developer Account

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your database and LINE credentials

# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database
npm run prisma:seed

# Start development server
npm run start:dev
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

### Environment Variables

Create `.env` file in backend:

```env
# Database
DATABASE_URL="sqlserver://localhost:1433;database=ticket_system;user=sa;password=yourpassword;encrypt=true;trustServerCertificate=true"

# JWT
JWT_SECRET="your-super-secret-key"
JWT_EXPIRES_IN="24h"

# LINE
LINE_CHANNEL_ID="your-channel-id"
LINE_CHANNEL_SECRET="your-channel-secret"
LINE_CHANNEL_ACCESS_TOKEN="your-access-token"

# App
PORT=3000
```

## 🔐 Default Credentials

After seeding:

- **Admin:** admin@example.com / admin123
- **Technician:** tech1@example.com / tech123

## 📱 Features

### User (LINE)
- ส่งข้อความ/รูปภาพแจ้งปัญหา
- รับแจ้งเตือนสถานะ Ticket

### Admin Dashboard
- ดู Ticket ทั้งหมด
- กรองตามสถานะ/ประเภท/ผู้รับผิดชอบ
- Assign งานให้ช่าง
- Update สถานะ (new, in_progress, done, cancel)
- ยกเลิกงาน

### Realtime Dashboard (TV)
- แสดงสถานะ Ticket แบบ Realtime
- เสียงแจ้งเตือนเมื่อมี Ticket ใหม่
- สถิติสรุป

### Reports
- สถิติแยกตามสถานะ/ประเภท/ผู้รับผิดชอบ
- แนวโน้มรายวัน
- Export Excel

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Tickets
- `GET /api/tickets`
- `GET /api/tickets/:id`
- `PATCH /api/tickets/:id`
- `PATCH /api/tickets/:id/assign`
- `PATCH /api/tickets/:id/status`

### Categories
- `GET /api/categories`
- `POST /api/categories`
- `PATCH /api/categories/:id`
- `DELETE /api/categories/:id`

### Users
- `GET /api/users`
- `GET /api/users/technicians`
- `POST /api/users`
- `PATCH /api/users/:id`

### Reports
- `GET /api/reports/summary`
- `GET /api/reports/export`

### LINE Webhook
- `POST /api/line/webhook`

## ⚡ Socket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `ticket:new` | Server → Client | Ticket ใหม่ |
| `ticket:updated` | Server → Client | Ticket อัพเดต |
| `ticket:assigned` | Server → Client | Ticket ถูก Assign |
| `stats:updated` | Server → Client | สถิติเปลี่ยน |

## 📝 License

MIT
