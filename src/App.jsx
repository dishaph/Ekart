import './App.css'
import Header from './Components/Header/Header'
import Footer from './Components/Footer/Footer'
import { Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './Pages/Dashboard/Dashboard'
import AddProduct from './Pages/AddProduct/AddProduct'
import CartPage from './Pages/Cart/CartPage'
import ErrorBoundary from './Components/ErrorBoundary/ErrorBoundary'
import AuthRouteProtection from './HOC/AuthRouteProtection'


const ProtectedAddProduct = AuthRouteProtection(AddProduct);

function App() {
  return (
    <div className="app-container">
      <ErrorBoundary>
        <Header />
        <main className="content">

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-product" element={<ProtectedAddProduct/>} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>

        </main>
        <Footer />
      </ErrorBoundary>
    </div>
  )
}

export default App
