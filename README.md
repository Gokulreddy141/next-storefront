#  Enterprise Cloud E-Commerce (Polyglot Microservices Architecture)

A production-grade, distributed e-commerce platform demonstrating modern system design, micro-frontend integration, and polyglot backend engineering.

## 🚀 Live Environments

* **Main Storefront (Next.js):** [INSERT YOUR VERCEL NEXT.JS URL HERE]
* **Checkout MFE (React):** [INSERT YOUR VERCEL REACT URL HERE]
* **Catalog API (.NET):** [INSERT YOUR RENDER .NET URL HERE]/api/products
* **Cart API (Node.js):** [INSERT YOUR RENDER NODE URL HERE]

---

##  System Architecture

This project moves away from the traditional monolith, embracing a decoupled, service-oriented architecture designed for scalability and independent deployments.

### 1. The System of Record: Catalog Service (.NET 8)
* **Architecture:** Clean Architecture (Domain-Driven Design principles).
* **Database:** Serverless PostgreSQL (hosted on Neon).
* **Deployment:** Dockerized and hosted on Render.
* **Responsibility:** Acts as the absolute source of truth for product data, inventory, and pricing. Uses Entity Framework Core with strict type safety.

### 2. The High-Speed Cache: Cart Service (Node.js)
* **Architecture:** Lightweight Express.js API.
* **Database:** Upstash Serverless Redis (In-memory datastore).
* **Deployment:** Native Node environment on Render.
* **Responsibility:** Shopping carts are highly ephemeral and require massive read/write speeds. Redis handles this gracefully, offloading traffic from the primary PostgreSQL database.

### 3. The SEO Entrypoint: Storefront (Next.js)
* **Architecture:** Next.js App Router.
* **Deployment:** Vercel Edge Network.
* **Responsibility:** Server-Side Rendering (SSR) for optimal SEO and initial load speeds. Consumes the .NET Catalog API securely on the server before sending HTML to the client.

### 4. The Isolated Domain: Checkout (React Micro-Frontend)
* **Architecture:** React + Vite Single Page Application (SPA).
* **Deployment:** Vercel.
* **Responsibility:** Operates as a completely independent Micro-Frontend (MFE). It consumes the Node.js Cart API. In a true enterprise scenario, a dedicated "Checkout Team" could deploy updates to this app without touching the main storefront.

---

##  Tech Stack

**Frontends:** Next.js (SSR), React (SPA), Vite, Tailwind CSS
**Backends:** C# / .NET 8 Web API, Node.js, Express.js
**Databases:** PostgreSQL (Neon Serverless), Redis (Upstash)
**DevOps & Hosting:** Docker, GitHub Actions/Webhooks, Vercel, Render

---

##  Engineering Decisions & Trade-offs

* **Why Polyglot?** .NET was chosen for the Catalog due to its robust type system, excellent ORM (EF Core), and suitability for complex financial/inventory logic. Node.js was chosen for the Cart API because its asynchronous, event-driven architecture pairs perfectly with the speed of Redis for lightweight JSON manipulation.
* **Why Micro-Frontends?** By splitting the Checkout into a separate React app, we simulate a multi-team enterprise environment where the checkout flow is mission-critical and deployed independently of the marketing/browsing pages.
* **Why Serverless DBs?** Neon Postgres and Upstash Redis scale to zero when idle, making them incredibly cost-effective for portfolio projects while maintaining enterprise-level connection pooling and speed when active.

---

## Running Locally

To run this distributed system locally, you will need to clone all four repositories and run them concurrently.

### 1. Catalog API (.NET)
```bash
git clone [YOUR_GITHUB_NET_REPO_URL]
cd net-catalog-service/CatalogService.API
dotnet run
# Runs on localhost:5003
2. Cart API (Node.js)
git clone [YOUR_GITHUB_NODE_REPO_URL]
cd node-cart-service
npm install
npm run dev
# Runs on localhost:5004
This is the victory lap. A spectacular, production-grade architecture means nothing if a recruiter or engineering manager doesn't understand what they are looking at within the first 15 seconds of opening your GitHub.

Because you used a "Polyrepo" approach (four separate repositories), the best strategy is to turn your Next.js Storefront repository into your "Master Hub." Since the storefront is the entry point for the user, its README.md should explain the entire distributed system.

Here is an aggressive, senior-level Master README. It is designed specifically to make a hiring manager say, "Okay, this developer actually understands systems, not just tutorials."

Copy this entire block and paste it into the README.md of your next-storefront repository on GitHub.

Markdown
# 🛒 Enterprise Cloud E-Commerce (Polyglot Microservices Architecture)

A production-grade, distributed e-commerce platform demonstrating modern system design, micro-frontend integration, and polyglot backend engineering.

## 🚀 Live Environments

* **Main Storefront (Next.js):** [INSERT YOUR VERCEL NEXT.JS URL HERE]
* **Checkout MFE (React):** [INSERT YOUR VERCEL REACT URL HERE]
* **Catalog API (.NET):** [INSERT YOUR RENDER .NET URL HERE]/api/products
* **Cart API (Node.js):** [INSERT YOUR RENDER NODE URL HERE]

---

## 🏗️ System Architecture

This project moves away from the traditional monolith, embracing a decoupled, service-oriented architecture designed for scalability and independent deployments.

### 1. The System of Record: Catalog Service (.NET 8)
* **Architecture:** Clean Architecture (Domain-Driven Design principles).
* **Database:** Serverless PostgreSQL (hosted on Neon).
* **Deployment:** Dockerized and hosted on Render.
* **Responsibility:** Acts as the absolute source of truth for product data, inventory, and pricing. Uses Entity Framework Core with strict type safety.

### 2. The High-Speed Cache: Cart Service (Node.js)
* **Architecture:** Lightweight Express.js API.
* **Database:** Upstash Serverless Redis (In-memory datastore).
* **Deployment:** Native Node environment on Render.
* **Responsibility:** Shopping carts are highly ephemeral and require massive read/write speeds. Redis handles this gracefully, offloading traffic from the primary PostgreSQL database.

### 3. The SEO Entrypoint: Storefront (Next.js)
* **Architecture:** Next.js App Router.
* **Deployment:** Vercel Edge Network.
* **Responsibility:** Server-Side Rendering (SSR) for optimal SEO and initial load speeds. Consumes the .NET Catalog API securely on the server before sending HTML to the client.

### 4. The Isolated Domain: Checkout (React Micro-Frontend)
* **Architecture:** React + Vite Single Page Application (SPA).
* **Deployment:** Vercel.
* **Responsibility:** Operates as a completely independent Micro-Frontend (MFE). It consumes the Node.js Cart API. In a true enterprise scenario, a dedicated "Checkout Team" could deploy updates to this app without touching the main storefront.

---

## 🛠️ Tech Stack

**Frontends:** Next.js (SSR), React (SPA), Vite, Tailwind CSS
**Backends:** C# / .NET 8 Web API, Node.js, Express.js
**Databases:** PostgreSQL (Neon Serverless), Redis (Upstash)
**DevOps & Hosting:** Docker, GitHub Actions/Webhooks, Vercel, Render

---

## 🧠 Engineering Decisions & Trade-offs

* **Why Polyglot?** .NET was chosen for the Catalog due to its robust type system, excellent ORM (EF Core), and suitability for complex financial/inventory logic. Node.js was chosen for the Cart API because its asynchronous, event-driven architecture pairs perfectly with the speed of Redis for lightweight JSON manipulation.
* **Why Micro-Frontends?** By splitting the Checkout into a separate React app, we simulate a multi-team enterprise environment where the checkout flow is mission-critical and deployed independently of the marketing/browsing pages.
* **Why Serverless DBs?** Neon Postgres and Upstash Redis scale to zero when idle, making them incredibly cost-effective for portfolio projects while maintaining enterprise-level connection pooling and speed when active.

---

## 💻 Running Locally

To run this distributed system locally, you will need to clone all four repositories and run them concurrently.

### 1. Catalog API (.NET)
```bash
git clone [YOUR_GITHUB_NET_REPO_URL]
cd net-catalog-service/CatalogService.API
dotnet run
# Runs on localhost:5003
2. Cart API (Node.js)
Bash
git clone [YOUR_GITHUB_NODE_REPO_URL]
cd node-cart-service
npm install
npm run dev
# Runs on localhost:5004
3. Storefront (Next.js)
Bash
git clone [YOUR_GITHUB_NEXT_REPO_URL]
cd next-storefront
npm install
npm run dev
# Runs on localhost:3000
4. Checkout MFE (React)
Bash
git clone [YOUR_GITHUB_REACT_REPO_URL]
cd react-checkout-mfe
npm install
npm run dev
# Runs on localhost:5173
***

### The Next Step

Populate those bracketed `[INSERT YOUR ... URL HERE]` sections with your real live links. 

Once you have this Master README locked into your Next.js repo, we can generate the smaller, highly-
