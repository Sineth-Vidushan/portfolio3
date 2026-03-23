# FitJam: The Ultimate Trainer-Client Fitness Platform

![FitJam Banner](https://via.placeholder.com/1200x400?text=FitJam+-+Connect.+Train.+Achieve.) <!-- Replace with an actual screenshot or banner -->

FitJam is a comprehensive, full-stack web application designed to bridge the gap between fitness professionals (Trainers) and fitness enthusiasts (Members). Built with a modern, performant tech stack, it provides a centralized hub for discovering trainers, managing fitness subscriptions, and streamlining client management.

---

## 🚀 The Problem It Solves

The fitness coaching industry often struggles with fragmented tools. Trainers use one app for social media reach, another for payments, and spreadsheets for client management. On the flip side, members find it difficult to discover verified trainers, compare pricing, and manage their training subscriptions in one place.

**FitJam solves this by offering a unified ecosystem:**
* **For Trainers**: An "Elite Portfolio" to showcase certifications, achievements, and social links; a dashboard to track active clients and estimated revenue; and built-in Stripe integration to easily create and sell customizable subscription packages.
* **For Members**: A seamless portal to discover classes and trainers, securely purchase training plans, and access a dedicated feed to stay engaged.

---

## ✨ Core Features & Functionality

### 1. Robust Role-Based Authentication
* **Dual Roles:** Completely isolated registration and login flows for `Members` and `Trainers`, ensuring appropriate dashboard access.
* **Security:** Powered by Supabase Auth with secure password handling, automated profile creation via database triggers, and protected API routes using Next.js Middleware.

### 2. Trainer Portfolios & Management
* **Elite Trainer Profiles:** Trainers can dynamically showcase their professional `certifications`, `achievements`, linked social media accounts, and structured `pricing_details`.
* **Analytics Dashboard:** Real-time visibility into active client counts and revenue estimations.
* **Plan Management:** Trainers can independently create, manage, and delete customized subscription packages for their clients.

### 3. Integrated Payments & Subscriptions (Stripe)
* **Secure Checkout:** Full integration with Stripe checkout sessions for secure transactions.
* **Subscription Lifecycle:** Automated tracking of user subscriptions (`active`, `canceled`, `past_due`) mapped precisely to trainer packages.
* **Database Synchronization:** Stripe price IDs and Webhooks synchronize seamlessly with the Supabase database.

### 4. Member Experience
* **Personalized Dashboard:** A personalized feed displaying updates, subscribed classes, and trainer content.
* **Discovery:** A comprehensive directory to browse trainers and available fitness classes.

---

## 🛠️ Technical Architecture & Stack

FitJam is built meticulously using industry-standard tools to ensure high performance, security, and scalability.

**Frontend:**
* **Next.js (App Router):** Leverages server-side rendering (SSR), optimized font loading, and seamless file-based routing.
* **React & TypeScript:** Strongly typed system ensuring code reliability, enhanced developer experience, and maintainability.
* **Tailwind CSS:** Utility-first styling for a highly responsive, custom design system.

**Backend & Database:**
* **Supabase:** Used for robust PostgreSQL database management, realtime capabilities, and Authentication (`supabase-js` & `@supabase/ssr`).
* **Row Level Security (RLS):** Stringent database policies ensuring Users and Trainers can only access authorized, relevant data (e.g., Members only see their own subscriptions, Trainers only see subscriptions referencing their packages).

**Payments:**
* **Stripe (@stripe/stripe-js):** Seamless, PCI-compliant payment processing, customized subscription webhooks, and secure product creation APIs.

---

## 🗂️ High-Level System Data Flow

1. **Authentication:** User inputs data ➝ Validated by Supabase ➝ Database trigger `on_auth_user_created` creates the typed Profile ➝ AuthProvider sets context and defines root-level access.
2. **Subscriptions:** Trainer creates a Package ➝ Backend auto-generates a Stripe Product/Price ➝ Member initiates checkout ➝ Stripe handles payment ➝ DB `subscriptions` table is updated.
3. **Authorization:** Middleware and `useAuth()` hook intercept requests, enforcing role-based redirects (e.g., blocking members from entering trainer hubs).

---

## 🏁 How to Run Locally

1. **Clone & Install Dependencies**
    ```bash
    git clone https://github.com/yourusername/fitjam-web.git
    cd fitjam-web
    npm install
    ```

2. **Environment Configuration**
    Set up your `.env.local` according to the `.env.local.example` file (Needs Supabase and Stripe keys).

3. **Run the Development Server**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view the application.

---

*This project was developed with a focus on writing clean, scalable TypeScript and implementing real-world production features like RLS and secure payment integration.*
