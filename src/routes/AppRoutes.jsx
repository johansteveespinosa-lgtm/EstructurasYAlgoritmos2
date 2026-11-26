import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Catalog from '../pages/Catalog';
import ProductDetail from '../pages/ProductDetail';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Account from '../pages/Account';
import Cart from '../pages/Cart';
import Orders from '../pages/Orders';
import Confirmation from '../pages/Confirmation';
import Admin from '../pages/Admin';
import Support from '../pages/Support';
import Placeholder from '../pages/Placeholder';
import UserRoutes from './UserRoutes';
import AdminRoutes from './AdminRoutes';

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogo" element={<Catalog />} />
            <Route path="/producto/:id" element={<ProductDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Register />} />
            <Route path="/carrito" element={<Cart />} />

            <Route element={<UserRoutes />}>
                <Route path="/cuenta" element={<Account />} />
                <Route path="/pedidos" element={<Orders />} />
                <Route path="/confirmacion/:id" element={<Confirmation />} />
                <Route path="/soporte" element={<Support />} />
            </Route>

            <Route element={<AdminRoutes />}>
                <Route path="/admin/*" element={<Admin />} />
            </Route>

            <Route path="*" element={<Placeholder title="Página no encontrada" />} />
        </Routes>
    );
}


