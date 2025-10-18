# PropSync - Real Estate Management System

A full-stack real estate management system built with React, Node.js, Express, Prisma, and PostgreSQL.

## Features

- **User Authentication**: JWT-based auth with role-based access (Admin, Accountant, Tenant)
- **Property Management**: CRUD operations for properties
- **Contract Management**: Upload contracts with PDF support, auto-calculate rents
- **Invoice Management**: Generate and track invoices
- **Dashboard**: KPIs and charts for financial overview
- **Alerts**: Automated email notifications for expiring contracts
- **Tenant Portal**: View contracts and payments

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS + Recharts
- **Backend**: Node.js + Express + Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: JWT
- **File Storage**: AWS S3 (for PDFs)
- **Email**: NodeMailer
- **Scheduling**: node-cron

## Local Development Setup

### Prerequisites

- Node.js (>=20)
- PostgreSQL (>=15)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd propsync
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env  # Update with your credentials
   npx prisma generate
   npx prisma migrate dev
   npm run seed  # Optional: seed with sample data
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

4. **Database Setup**
   - Create a PostgreSQL database named `propsync`
   - Update `DATABASE_URL` in `backend/.env`

### Environment Variables

Create `.env` in the backend directory:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/propsync"
JWT_SECRET="your-super-secret-jwt-key"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-app-password"
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_REGION="us-east-1"
S3_BUCKET_NAME="propsync-contracts"
PORT=5000
NODE_ENV="development"
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Properties
- `GET /api/properties` - Get all properties
- `POST /api/properties` - Create property
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property

### Contracts
- `GET /api/contracts` - Get all contracts
- `POST /api/contracts` - Create contract (with PDF upload)
- `PUT /api/contracts/:id` - Update contract
- `DELETE /api/contracts/:id` - Delete contract

### Invoices
- `GET /api/invoices` - Get all invoices
- `POST /api/invoices` - Create invoice
- `PUT /api/invoices/:id` - Update invoice
- `DELETE /api/invoices/:id` - Delete invoice

### Dashboard
- `GET /api/dashboard/kpis` - Get KPIs

## AWS Deployment (Free Tier)

### EC2 Setup
1. Launch Ubuntu 24.04 t2.micro instance
2. Install Node.js, Git, PostgreSQL client
3. Clone repo and install dependencies
4. Set environment variables
5. Use PM2 to run the app: `pm2 start server.js`

### RDS Setup
1. Create PostgreSQL instance (free tier)
2. Update security group for EC2 access
3. Update `DATABASE_URL` in production

### S3 Setup
1. Create S3 bucket for contract PDFs
2. Configure IAM permissions
3. Update AWS credentials in `.env`

### Frontend Deployment
1. Deploy to Vercel: `vercel --prod`
2. Set `REACT_APP_API_URL` to EC2 public IP

## Scripts

- `npm run dev` - Start development server (backend/frontend)
- `npm run build` - Build for production
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed database with sample data

## Project Structure

```
propsync/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── utils/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── .env
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   └── App.jsx
│   └── tailwind.config.js
├── scripts/
│   └── seed.js
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

ISC
