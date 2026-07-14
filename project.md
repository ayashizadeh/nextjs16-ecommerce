# ShopZone Project

## Overview

ShopZone is a modern online store project built with Next.js.
The goal is to create a complete e-commerce platform with a clean architecture, reusable components, product management, cart system, and dashboard features.

---

## Tech Stack

* Next.js 16 (App Router)
* React 19
* TypeScript
* Tailwind CSS
* Next/Image
* Git / GitHub

---

# Current Project Structure

```
app/
│
├── layout.tsx
├── page.tsx
│
└── products/
    └── [slug]/
        └── page.tsx


components/
│
├── layout/
│   ├── Header.tsx
│   └── Footer.tsx
│
├── home/
│   └── Hero.tsx
│
└── product/
    ├── ProductList.tsx
    └── ProductCard.tsx


data/
└── products.ts


types/
└── product.ts
```

---

# Completed Features

## Layout

* Root layout created
* Global styles configured
* Header added
* Footer added

## Home Page

* Hero section created
* Product section added
* ProductList connected to Home page

## Product System

* Product type created
* Product data separated from UI
* ProductCard component created
* ProductList uses map() to render products
* Product images displayed using Next/Image

## Product Detail Page

* Dynamic route created:

```
/products/[slug]
```

* Product slug received from URL
* Product found using slug
* Product detail page displays:

  * Image
  * Name
  * Description
  * Price
  * Category
  * Stock

## Navigation

* ProductCard connected to product detail page using Next.js Link

---

# Product Type

Current product model:

```ts
export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
};
```

---

# Architecture Decisions

* Keep data separated from UI components
* Use reusable components
* Avoid unnecessary file movement
* Keep project structure stable
* Use Server Components whenever possible
* Add Client Components only when interaction is needed

---

# Current Status

Completed:

✅ Header
✅ Footer
✅ Hero Section
✅ Product Card Design
✅ Product List
✅ Product Data
✅ Dynamic Product Route
✅ Product Detail Page
✅ Product Navigation

---

# Next Steps

Planned features:

1. Improve Product Detail UI

   * Better layout
   * Gallery
   * Breadcrumb
   * Related products

2. Cart System

   * Add to cart
   * Cart state management
   * Local storage

3. Authentication

4. Dashboard

   * Product management
   * User management

5. Database integration

```

---

این فایل از این به بعد نقش **نقطه مرجع پروژه** را دارد.  
جلسه بعد فقط کافی است همین وضعیت را ببینیم و ادامه بدهیم؛ دیگر ساختار یا کارهای انجام‌شده را دوباره حدس نمی‌زنیم.
```
