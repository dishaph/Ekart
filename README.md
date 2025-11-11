# Ekart App

Dynamic E-Commerce Product Management Application  
A modern **React** based e-commerce platform that allows users to browse, add, search, and manage products with a seamless checkout experience.  
It demonstrates essential web app concepts such as routing, form validation, local data persistence, and reusable UI components.  

---

# Preview

EkartApp screenshots attached in ./src/assets

---

# Features

**Header & Footer:**  Consistent navigation header and footer components across all pages for a complete layout experience. Dynamic cart badge count in the header.

**Routing & Navigation:**  Implemented using **React Router** to navigate easily between Dashboard, Add Product, and Checkout pages.

**Pages Included:**
1. **Dashboard:** Displays all available products fetched dynamically from a local **json-server** database.  
2. **Add Product:** Allows users to add a new product through a validated form built with **Formik** and **Yup**.  
3. **Checkout / My Cart:** Displays products added to the cart with an option to remove, increase or decrease count or confirm checkout.

**API Integration with json-server:**  All CRUD operations (GET, POST, PUT, DELETE) are handled using **Axios** requests to `http://localhost:5001/products`, where `db.json` acts as the mock backend.

**Form Validation:**  Implemented using **Yup** schema validation integrated with **Formik** forms.

**Search Functionality:**  Users can search for products dynamically by name, brand or category on the Dashboard page.

**Reusable Components:**  Includes reusable Card, Input, and Button components that maintain reusability throughout the app.

**Responsive UI:**  Styled with **Material UI (MUI)** for a consistent, modern, and responsive design across all devices.

---

# Usage

1. Navigate to the **Dashboard** to view all products.  
2. Use the **Search Bar** to filter products dynamically.  
3. Go to **Add Product** to create a new product entry.  
4. Fill in details such as product name, brand, price, description, image, stock and category — all validated using Yup.  
5. Add items to the Cart and proceed to the Checkout page.
6. Items not in stock cannot be added to cart. 
7. Data remains persistent using localStorage until manually cleared.

---

# Tech Stack

Technology              Purpose 
 React                  Frontend framework 
 Material UI            UI components 
 Formik + Yup           Form creation and validation 
 React Router           Navigation between pages 
 LocalStorage           Persistent data storage 
 Vite                   Fast build and development tool 

---

# Data Storage

All product data is stored in db.json, served through json-server at http://localhost:5001/products.
Axios handles all CRUD operations to interact with this local database.
The Cart data is managed in local storage for persistence

---

# Installation
**Clone the repo**
```bash
git clone https://github.com/dishaph/Ekart.git
cd ekart
npm install

Start the local backend (json-server):
   ```bash
    cd Data
   npx json-server --watch db.json --port 5001

Start the frontend
  ```bash
   npm start dev

---

# Project Structure

src/
├── assets/
├── Components/
|   ├── ErrorBoundary/
│   ├── Header/
│   ├── Footer/
│   ├── ProductCard/
├── Context/
├── HOC/
├── Hooks/
├── Pages/
│   ├── Dashboard/
│   ├── AddProduct/
│   ├── Checkout/
├── Services/
│   └── ProductService.js
├── App.jsx
└── main.jsx
