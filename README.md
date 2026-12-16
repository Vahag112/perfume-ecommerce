# Perfume E-Commerce Platform

A full-stack e-commerce application for browsing and purchasing perfumes, built with modern web technologies.

This project was developed as a portfolio project to demonstrate full-stack development skills, including authentication, product management, shopping cart functionality, order processing, and role-based access control.

## Features

### User Features

- User registration and login
- JWT-based authentication
- Access and refresh token management
- User profile management
- Profile avatar upload
- Browse perfume products
- Shopping cart management
- Wishlist management
- Place orders
- View order history

### Admin Features

- Admin dashboard with store statistics
- Product management
- Order management
- User management
- Role-based access control
- Protected admin routes

### Additional Features

- Responsive user interface
- REST API architecture
- Image upload functionality
- Protected API endpoints
- Client-server integration

## Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- SCSS

### Backend
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication

## Project Structure

```text
perfume-ecommerce-platform/
│
├── client/
│   ├── app/
│   ├── public/
│   └── ...
│
└── server/
    ├── src/
    ├── prisma/
    └── ...
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- PostgreSQL

### 1. Clone the repository

```bash
git clone [https://github.com/Vahag112/perfume-ecommerce.git](https://github.com/Vahag112/perfume-ecommerce.git)
cd perfume-ecommerce
```

```bash
cd perfume-ecommerce-platform
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file based on the provided `.env.example` file.

Configure the required environment variables locally.

Run database migrations:

```bash
npx prisma migrate deploy
```

Start the backend development server:

```bash
npm run start:dev
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file and configure the required environment variables.

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:3000
```

## Environment Variables

The application requires environment variables for database connectivity, authentication, and API configuration.

For security reasons, actual environment files are not included in this repository.

Use the example environment files as templates and provide your own local configuration.

**Never commit real credentials, secrets, API keys, or database passwords to GitHub.**

## Future Improvements

- Advanced product search and filtering
- Product reviews and ratings
- Enhanced admin dashboard
- Advanced order management
- Online payment integration
- UI/UX improvements
- Performance optimizations


- GitHub: [GitHub](https://github.com/Vahag112)


Developed as a full-stack portfolio project.