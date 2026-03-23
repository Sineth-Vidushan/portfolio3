# TechShop E-Commerce Platform

A modern, full-stack e-commerce application built with Next.js, tailored for selling technology products. This project demonstrates a complete shopping experience from product discovery to secure checkout.

## 🚀 Features

- **User Authentication**: Secure login and registration using NextAuth. Supports both credential-based authentication and OAuth providers (Google).
- **Product Catalog**: Dynamic product listings with categories, detailed product pages, and a "Latest Arrivals" section.
- **Shopping Cart**: Fully functional cart management system built with React Context API.
- **Secure Checkout**: Integrated with Stripe for secure and seamless payment processing.
- **Order Management**: Users can view their order history and track the status of their purchases.
- **Admin Dashboard**: Dedicated interface for managing products, categories, and viewing orders.
- **Product Requests**: Users can request specific products if they are not currently in the catalog.
- **Responsive Design**: Fully responsive user interface built with Tailwind CSS, ensuring a great experience on desktop and mobile.

## 💻 Tech Stack

- **Frontend**: Next.js (App Router), React 19, Tailwind CSS, Headless UI, React Icons
- **Backend**: Next.js API Routes, NextAuth.js
- **Database**: PostgreSQL (hosted on Supabase), Prisma ORM
- **Payments**: Stripe Checkout
- **Email Communications**: Resend
- **Language**: TypeScript

## 🗄️ Database Schema Synopsis

The platform utilizes a structured relational database with Prisma:
- **User**: Manages customer and administrator profiles, including roles and authentication data.
- **Product**: Stores product details (name, price, stock, category, images).
- **Order**: Tracks customer orders, their total values, and payment statuses.
- **OrderItem**: Links specific products and quantities to respective orders.

## 🛠️ Getting Started

### Prerequisites

Ensure you have Node.js and npm installed. You will also need:
- A PostgreSQL database (e.g., Supabase)
- A Stripe account for handling payments
- A Google Cloud console project for OAuth
- A Resend account for transactional emails

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/techshop.git
   cd techshop
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory and add the necessary environment variables. Refer to the services mentioned in the prerequisites to acquire the required keys. (Keys for the database, NextAuth, Stripe, Resend, and Google Auth are required).

4. Run database migrations:
   ```bash
   npx prisma db push
   # or npx prisma migrate dev
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

- `/src/app/api` - Backend API routes for authentication and NextAuth configuration
- `/src/app/(shop)` and `/src/app/product` - Main storefront routes including categories and products
- `/src/app/cart` and `/src/app/checkout` - Cart handling and stripe checkout interfaces
- `/src/app/admin` - Administrator dashboard pages
- `/src/app/account` - User profile and order history pages
- `/src/app/auth`, `/src/app/login`, `/src/app/register` - Authentication flows
- `/src/app/components` - Reusable UI components 
- `/src/context` - React Context definitions (e.g., CartContext)
- `/prisma` - Database schemas and configuration

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
