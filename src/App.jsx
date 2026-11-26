import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';
import AuthProvider from './context/AuthProvider';
import CartProvider from './context/CartProvider';

export default function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <Navbar />
                <AppRoutes />
                <Footer />
            </CartProvider>
        </AuthProvider>
    );
}
