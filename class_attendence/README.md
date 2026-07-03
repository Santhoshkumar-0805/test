# School Attendance Management Application

## Overview
A production-ready school attendance management app with role-based access, PostgreSQL persistence, JWT authentication, and LLM-powered attendance agents via GitHub Models API.

## Project Structure
- `/client` - React + Material UI frontend
- `/server` - Node.js + Express backend
- `.env.example` - environment variables template

## Setup
1. Copy `.env.example` to `.env` in `/server`.
2. Install dependencies:
   - `npm run install-all`
3. Configure PostgreSQL and run migrations/seeds:
   - `npx sequelize-cli db:create --env development --config server/config/database.js`
   - `npx sequelize-cli db:migrate --config server/config/database.js`
   - `npx sequelize-cli db:seed:all --config server/config/database.js`
4. Run the app:
   - `npm run dev`

## GitHub PAT Token
- Create a GitHub PAT with `repo` and `read:org` scopes if needed.
- Set `GITHUB_PAT_TOKEN` in `/server/.env`.

## Demo Users
- Super Admin: superadmin@school.com / Pass123!
- School Admin: schooladmin@school.com / Pass123!
- Teacher: teacher@school.com / Pass123!
- Student: student@school.com / Pass123!
- Parent: parent@school.com / Pass123!

## Agents
- `POST /api/agents/analyze`
- `POST /api/agents/alert`
- `POST /api/agents/report`
- `POST /api/agents/leave-eval`
- `POST /api/agents/chat`

## Notes
- Frontend uses MUI, Recharts, and a role-aware sidebar.
- All agent calls are logged to `AgentLogs`.
- Rate limiting is applied to agent endpoints.
