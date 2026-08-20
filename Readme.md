
# 🛍️ AuraStore - E-Commerce Website

AuraStore is a modern and responsive e-commerce website designed to provide users with a smooth online shopping experience. The project includes product browsing, shopping cart management, checkout, and an informational About page.

The website uses a modern glassmorphism-style interface with purple/indigo gradients, responsive layouts, and interactive JavaScript functionality.

---

## 📌 Project Overview

**AuraStore** is a frontend-based e-commerce project created using:

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Bootstrap Icons
- Google Fonts
- LocalStorage

The project demonstrates the implementation of a complete basic shopping flow:

```text
Home
  ↓
Products
  ↓
Add to Cart
  ↓
Shopping Cart
  ↓
Checkout
  ↓
Order/Payment Flow
````

---

## ✨ Features

### 🏠 Home Page

* Modern landing page
* Navigation bar
* Product section
* Popular products
* New arrivals
* Responsive design
* Add-to-cart functionality

### 🛒 Shopping Cart

* Add products to cart
* Increase/decrease product quantity
* Remove products
* Automatically calculate subtotal
* Display total cart quantity
* Cart data stored using browser `localStorage`
* Free-shipping progress indicator

### 💳 Checkout

* Shipping information form
* Payment section
* Order summary
* Checkout steps
* Form validation
* Responsive checkout layout

### ℹ️ About Page

* Information about AuraStore
* Modern responsive layout
* Brand presentation

### 🎨 UI/UX

* Glassmorphism design
* Gradient backgrounds
* Responsive navigation
* Hover animations
* Custom buttons
* Toast notifications
* Bootstrap Icons
* Google Fonts

---

## 🛠️ Technologies Used

| Technology      | Purpose                         |
| --------------- | ------------------------------- |
| HTML5           | Website structure               |
| CSS3            | Styling and layout              |
| JavaScript      | Interactivity and functionality |
| Bootstrap 5     | Responsive UI components        |
| Bootstrap Icons | Icons                           |
| Google Fonts    | Typography                      |
| LocalStorage    | Cart data persistence           |

---

## 📂 Project Structure

```text
e-commerce/
│
├── index.html
├── about.html
├── product.html
├── cart.html
├── checkout.html
│
├── css/
│   ├── styles.css
│   ├── custom.css
│   ├── product.css
│   ├── cart.css
│   ├── checkout.css
│   └── aboutus.css
│
├── js/
│   └── scripts.js
│
├── assets/
│   ├── Amazon_icon.png
│   ├── favicon.ico
│   ├── *.webp
│   ├── *.jpg
│   ├── *.png
│   └── other image assets
│
└── .vscode/
    └── settings.json
```

---

## 📄 Main Pages

### `index.html`

The main homepage of the website.

It contains:

* Navigation
* Hero section
* Product listing
* Popular products
* New arrivals
* Cart navigation

---

### `product.html`

Displays product-related information and allows users to interact with products.

---

### `cart.html`

Displays products added by the customer.

The cart uses JavaScript and browser `localStorage` to maintain shopping cart data.

Example cart storage:

```javascript
localStorage.setItem(
    "aurastore_cart",
    JSON.stringify(cart)
);
```

---

### `checkout.html`

Provides the checkout interface where users can enter:

* First name
* Last name
* Address
* City
* State
* ZIP/Postal code
* Payment information

---

### `about.html`

Contains information about the AuraStore brand and website.

---

## ⚙️ JavaScript Functionality

The main JavaScript file is:

```text
js/scripts.js
```

It provides common functionality across the website.

### Cart Count

The navigation bar automatically displays the number of products in the cart.

```javascript
updateNavCartCount();
```

---

### Add Product to Cart

Products can be added using:

```javascript
addToCartGlobal(id, name, price, qty);
```

The function:

1. Reads the existing cart.
2. Checks whether the product already exists.
3. Updates the quantity if it exists.
4. Adds a new item if it doesn't exist.
5. Saves the cart to `localStorage`.
6. Updates the navigation cart count.
7. Displays a toast notification.

---

### LocalStorage

Cart information is stored under:

```text
aurastore_cart
```

Example:

```json
[
  {
    "id": 1,
    "name": "Product Name",
    "price": 49.99,
    "qty": 2
  }
]
```

This allows cart information to remain available when the user navigates between pages.

---

## 🎨 Design System

AuraStore uses a purple/indigo-based design system.

### Primary Colors

```text
Primary:       #6c5ce7
Primary Dark:  #4f46e5
Secondary:     Pink/Magenta
Accent:        Electric Cyan
```

### Design Style

The project uses:

* Glassmorphism
* Gradient backgrounds
* Rounded cards
* Soft shadows
* Animated buttons
* Responsive layouts

---

## 📱 Responsive Design

The website is designed to work across different screen sizes:

* 💻 Desktop
* 💻 Laptop
* 📱 Mobile
* 📲 Tablet

Bootstrap's responsive grid system is used to improve compatibility across devices.

---

## 🚀 How to Run the Project

This is a frontend-only project, so no backend server or database is required.

### Method 1 - Open Directly

1. Extract the project ZIP file.
2. Open the `e-commerce` folder.
3. Open:

```text
index.html
```

in a web browser.

---

### Method 2 - Using VS Code

Open the project in Visual Studio Code.

```text
File → Open Folder → e-commerce
```

Then open:

```text
index.html
```

You can use the **Live Server** extension for a better development experience.

Right-click:

```text
index.html
```

and select:

```text
Open with Live Server
```

---

## 🔄 Application Flow

```text
                ┌───────────────┐
                │    Homepage   │
                │  index.html   │
                └───────┬───────┘
                        │
                        ▼
                ┌───────────────┐
                │    Products   │
                │ product.html  │
                └───────┬───────┘
                        │
                   Add to Cart
                        │
                        ▼
                ┌───────────────┐
                │ Shopping Cart │
                │   cart.html   │
                └───────┬───────┘
                        │
                     Checkout
                        │
                        ▼
                ┌───────────────┐
                │   Checkout    │
                │ checkout.html │
                └───────────────┘
```

---

## 💾 Data Storage

Currently, the project does not use a backend database.

Shopping cart information is stored in the browser using:

```javascript
localStorage
```

Storage key:

```text
aurastore_cart
```

### Important

Because the project uses `localStorage`, cart information is specific to the user's browser/device.

There is currently no:

* User authentication
* Backend API
* MySQL database
* MongoDB database
* Real payment gateway
* Server-side order management

---

## 🔐 Security

This project is currently a frontend demonstration project.

For a production e-commerce application, the following should be implemented:

* User authentication
* Backend API
* Password hashing
* Server-side validation
* Secure payment gateway
* Database
* HTTPS
* Authentication tokens/session management
* Server-side order processing

---

## 🔮 Future Improvements

The project can be extended with:

### 👤 User Authentication

* Registration
* Login
* Logout
* User profile

### 🗄️ Backend

Possible backend technologies:

* Java Spring Boot
* Node.js + Express
* PHP
* .NET

### 💾 Database

Possible databases:

* MySQL
* PostgreSQL
* MongoDB

### 💰 Payment Integration

Possible payment providers:

* Razorpay
* Stripe
* PayPal

### 📦 Order Management

Add:

* Order history
* Order tracking
* Order status
* Invoice generation

### 🔎 Product Features

Add:

* Product search
* Category filtering
* Price sorting
* Product reviews
* Product ratings
* Wishlist

---

## 📸 Screenshots

Add project screenshots here.

Example:

```markdown
![Home Page](screenshots/home.png)

![Products](screenshots/products.png)

![Shopping Cart](screenshots/cart.png)

![Checkout](screenshots/checkout.png)
```

---

## 👨‍💻 Developer

**Pradhum Walavalkar**

Junior Web Developer

### Skills

* HTML
* CSS
* JavaScript
* Bootstrap
* Java
* Spring Boot
* React
* MySQL
* MongoDB

---

## 📜 License

This project is created for educational and demonstration purposes.

You are free to modify and improve the project for learning and development purposes.

---

## ⭐ Acknowledgements

This project uses:

* Bootstrap
* Bootstrap Icons
* Google Fonts
* Start Bootstrap concepts/components

---

## 📌 Project Status

```text
Frontend:        ✅ Completed
Responsive UI:   ✅ Implemented
Shopping Cart:   ✅ Implemented
LocalStorage:    ✅ Implemented
Checkout UI:     ✅ Implemented
Backend:         ❌ Not implemented
Database:        ❌ Not implemented
Authentication:  ❌ Not implemented
Payment Gateway: ❌ Not implemented
```

---

## 🚀 Future Full-Stack Version

A complete production version can follow this architecture:

```text
React.js
    │
    │ REST API
    ▼
Spring Boot
    │
    ├── Spring Security
    ├── JWT Authentication
    ├── Spring Data JPA
    │
    ▼
MySQL Database
```

This would transform AuraStore from a frontend demonstration into a complete full-stack e-commerce application.

````

### Recommended README filename

Save it in the root of your project as:

```text
e-commerce/
├── README.md
├── index.html
├── about.html
├── product.html
├── cart.html
└── checkout.html
````

This version is also suitable for putting the project on **GitHub** and explaining it in a **Java/Full-Stack developer portfolio**.
