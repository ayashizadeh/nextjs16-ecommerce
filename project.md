# ShopZone Project

## Overview

ShopZone is a modern online store project built with Next.js.

The goal is to create a complete e-commerce platform with clean architecture, reusable components, product management, cart system, checkout flow, and dashboard features.

---

# Tech Stack

* Next.js 16 (App Router)
* React 19
* TypeScript
* Tailwind CSS
* Next/Image
* Zustand
* React Hook Form
* Zod
* Git / GitHub

---

# Current Project Structure

```
app/
│
├── layout.tsx
├── page.tsx
│
├── products/
│   ├── page.tsx
│   └── [slug]/
│       └── page.tsx
│
├── cart/
│   └── page.tsx
│
├── checkout/
│   └── page.tsx
│
└── components/
    │
    ├── layout/
    │   ├── Navbar.tsx
    │   └── Footer.tsx
    │
    ├── home/
    │   └── Hero.tsx
    │
    ├── product/
    │   ├── ProductList.tsx
    │   ├── ProductCard.tsx
    │   └── AddToCartButton.tsx
    │
    ├── cart/
    │   ├── CartItem.tsx
    │   └── CartSummary.tsx
    │
    └── ui/
        ├── Input.tsx
        ├── FormInput.tsx
        └── FormTextarea.tsx


data/
└── products.ts


types/
├── product.ts
└── cart.ts


schemas/
└── checkoutSchema.ts


stores/
└── cartStore.ts
```

---

# Completed Features

## Layout

✅ Root layout created
✅ Global styles configured
✅ Navbar created
✅ Footer created

---

## Home Page

✅ Hero section created
✅ Product section added
✅ ProductList connected to Home page

---

## Product System

✅ Product type created
✅ Product data separated from UI
✅ ProductCard component created
✅ ProductList uses map()
✅ Product images displayed using Next/Image

---

## Product Detail Page

Dynamic route:

```
/products/[slug]
```

Implemented:

* Slug handling
* Product searching by slug
* Product detail display:

  * Image
  * Name
  * Description
  * Price
  * Category
  * Stock

---

# Cart System

## State Management

Initially implemented with React Context.

Refactored to Zustand.

Current store:

```
stores/cartStore.ts
```

Features:

✅ Add product to cart

```ts
addToCart()
```

✅ Increase quantity

```ts
increaseQuantity()
```

✅ Decrease quantity

```ts
decreaseQuantity()
```

✅ Remove product

```ts
removeFromCart()
```

✅ Local storage persistence

Using:

```ts
persist()
```

---

# Cart Architecture

Flow:

```
Product Page

↓

AddToCartButton

↓

Zustand Store

↓

Cart Page

↓

Cart Summary
```

---

# Form System

Checkout form implemented with:

* React Hook Form
* Zod Validation

Structure:

```
Checkout Page

↓

FormProvider

↓

FormInput / FormTextarea

↓

useFormContext

↓

Zod Schema

↓

Validation Errors
```

---

# Validation

Schema:

```
schemas/checkoutSchema.ts
```

Fields:

```ts
firstName
lastName
email
phone
address
city
country
zipCode
```

Validation handled by:

```ts
zodResolver()
```

---

# Reusable Components

Created:

## FormInput

Features:

* Label
* Input
* Error message
* React Hook Form connection
* TypeScript support

---

## FormTextarea

Used for:

* Address
* Multi-line text fields

---

# Architecture Decisions

* Keep data separated from UI
* Use reusable components
* Use Server Components whenever possible
* Use Client Components only when interaction is required
* Use Zustand for global client state
* Use React Hook Form for forms
* Use Zod for validation
* Avoid unnecessary file movement
* Keep project structure stable

---

# Current Status

Completed:

✅ Layout
✅ Navbar
✅ Footer
✅ Hero Section
✅ Product System
✅ Product Detail Page
✅ Product Navigation
✅ Cart State Management with Zustand
✅ Cart Components
✅ React Hook Form Setup
✅ Zod Validation Setup
✅ Reusable Form Components

---

# Current Development

In Progress:

🔄 Complete Checkout Flow

Tasks:

* Connect Checkout with Cart
* Show order summary
* Calculate final price
* Handle empty cart
* Create Order model

---

# Next Steps

## 1. Complete Checkout

* Cart summary in checkout
* Customer information
* Submit order

## 2. Order System

Create:

```
types/order.ts
```

Features:

* Order data
* Customer information
* Products
* Total price

## 3. Authentication

Features:

* Register
* Login
* User session

## 4. Dashboard

Features:

* Product management
* User management
* Order management

## 5. Database Integration

Planned:

* Prisma
* PostgreSQL
* Server Actions
* API routes

---

# Project Learning Goal

Build a complete production-style e-commerce application while learning:

* Next.js architecture
* TypeScript patterns
* State management
* Form handling
* Validation
* Database design
* Authentication
* Dashboard development

```
```
