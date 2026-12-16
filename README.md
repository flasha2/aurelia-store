# AURELIA — Curated Living & Objects

A full-stack e-commerce web application for curated architectural furniture, lighting, decor, and textiles. Built for **Web Programming (Fall 2026) — Faculty of Computers and Data Science, Alexandria University**.

The application pairs a Figma-faithful light/dark landing page and multi-view storefront with a Node.js, Express, and MongoDB backend for permanent data storage across products and guest orders.

---

## Team Members

| Full Name             | Student ID   | Main Contribution                                                                        |
| :-------------------- | :----------- | :--------------------------------------------------------------------------------------- |
| **Hassan Ahmed Adel** | `2406247253` | Shop Catalog Page, Category Filtering UI & `GET /api/products` Filtering API             |
| **Marwan mahmoud**    | `2406247215` | Landing Page, Figma Light/Dark Fidelity & Featured Editions Integration                  |
| **Yehia mohamed**     | `2406246669` | Product Details Page, Related Products & `GET /api/products/:id` API                     |
| **Farouk elsayed**    | `2406248088` | Mongoose Models (`Product`, `Order`), Database Seeding (`seed.js`) & Server Setup        |
| **Karim Mohamed **    | `2406247459` | Manage Catalog Page & Full Product CRUD (`POST`, `PUT`, `DELETE /api/products`)          |
| **Hamo Arafa**        | `2406249669` | Shopping Cart, Guest Checkout Form & `POST /api/orders` API                              |
| **Karim El Hadarawy** | `2406245187` | Orders History (`GET /api/orders`), Light/Dark Theme System, SPA Routing & Documentation |

---

## Tech Stack

- **Frontend:** HTML5, CSS3 (Custom Properties, Flexbox, Grid, Responsive Media Queries), Vanilla JavaScript (ES6+, Fetch API, `localStorage`)
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB, Mongoose

---

## Project Structure

aurelia-project/
├── backend/
│ ├── models/
│ │ ├── Product.js
│ │ └── Order.js
│ ├── data.js
│ ├── seed.js
│ ├── server.js
│ ├── package.json
│ └── .env.example
├── frontend/
│ ├── index.html
│ ├── styles.css
│ └── script.js
├── screenshots/
│ ├── home-light.png
│ ├── home-dark.png
│ ├── shop.png
│ ├── manage.png
│ └── cart.png
├── .gitignore
└── README.md

````

---

## How to Run Locally

### 1. Prerequisites

- **Node.js** (v18+ recommended)
- **MongoDB Community Server** running locally on port `27017`

### 2. Environment Variables

Inside `backend/`, create a `.env` file (based on `.env.example`):

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/aurelia_db
````

### 3. Install, Seed, and Start

Open a terminal in the `backend/` folder and run:

```bash
cd backend
npm install
npm run seed
npm run dev
```

Then open your browser and visit:

```text
http://localhost:5000
```

---

## API Routes

### Products (`/api/products`)

| Method   | Endpoint            | Description                                                                 |
| :------- | :------------------ | :-------------------------------------------------------------------------- |
| `GET`    | `/api/products`     | Fetch all products (supports `?category=` and `?search=` query filters)     |
| `GET`    | `/api/products/:id` | Fetch a single product by MongoDB `_id` (`400` invalid ID, `404` not found) |
| `POST`   | `/api/products`     | Create a new product in MongoDB (`201` created, `400` validation error)     |
| `PUT`    | `/api/products/:id` | Update an existing product by `_id` (`200` updated, `400`/`404` on error)   |
| `DELETE` | `/api/products/:id` | Delete a product by `_id` (`200` deleted, `400`/`404` on error)             |

### Orders (`/api/orders`)

| Method | Endpoint      | Description                                                                     |
| :----- | :------------ | :------------------------------------------------------------------------------ |
| `GET`  | `/api/orders` | Fetch all guest orders sorted by newest first                                   |
| `POST` | `/api/orders` | Create and save a new guest order (`201` created, `400` missing/invalid fields) |

---

## Screenshots

> Add your screenshots to a `screenshots/` folder in the repo root and update the filenames below.

### Landing Page — Light Mode

![Landing Page Light](screenshots/home-light.png)

### Landing Page — Dark Mode

![Landing Page Dark](screenshots/home-dark.png)

### Shop Catalog & Filtering

![Shop Catalog](screenshots/shop.png)

### Manage Catalog (CRUD)

![Manage Catalog](screenshots/manage.png)

### Cart & Guest Checkout

![Cart and Checkout](screenshots/cart.png)
