
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/dashboard/Dashboard";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import ProductList from "./pages/admin/products/ProductList";
import ProductForm from "./pages/admin/products/ProductForm";
import CategoryList from "./pages/admin/categories/CategoryList";
import CategoryForm from "./pages/admin/categories/CategoryForm";
import BannerForm from "./pages/admin/banners/BannerForm";


import Home from "./pages/website/home/Home";
import BrandList from "./pages/admin/brands/BrandList";
import BrandForm from "./pages/admin/brands/BrandForm";
import BannerList from "./pages/admin/banners/BannerList";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import AboutPage from "./pages/website/about/About";
import Products from "./pages/website/products/Products";
import Gallery from "./pages/website/gallery/Gallery";
import Contact from "./pages/website/contact/Contact";
import Brands from "./pages/website/brands/Brands";
import ProductDetails from "./pages/website/products/ProductDetails";

export default function App() {
  return (
    <BrowserRouter>
  <Header />
      <Routes>
        {/* Public website */}
        <Route path="/" element={<Home />} />
<Route path="/about" element={<AboutPage />} />
<Route path="/products" element={<Products />} />
<Route
  path="/products/:slug"
  element={<ProductDetails />}
/>
<Route path="/brands" element={<Brands />} />

<Route path="/gallery" element={<Gallery />} />
<Route path="/contact" element={<Contact />} />
        {/* Admin login */}
        <Route path="/admin/login" element={<Login />} />

        {/* Protected admin pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="products" element={<ProductList />} />
            <Route path="products/new" element={<ProductForm />} />
            <Route path="products/edit/:id" element={<ProductForm />} />
            <Route path="banners" element={<BannerList />} />
            <Route
              path="/admin/categories/new"
              element={<CategoryForm />}
            />

            <Route
              path="/admin/categories/edit/:id"
              element={<CategoryForm />}
            />
            <Route
              path="/admin/categories"
              element={<CategoryList />}
            />
            {/* BRANDS MANAGEMENT */}
<Route path="/admin/brands" element={<BrandList />} />

<Route path="/admin/brands/new" element={<BrandForm />} />

<Route path="/admin/brands/edit/:id" element={<BrandForm />} />
  <Route
            path="banners/new"
            element={<BannerForm />}
          />

          <Route
            path="banners/:id/edit"
            element={<BannerForm />}
          />

          </Route>
          
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}
