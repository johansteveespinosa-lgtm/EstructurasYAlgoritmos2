import { Link } from 'react-router-dom';
import { Headphones, ShieldCheck, Monitor } from 'lucide-react';
import styles from './Footer.module.scss';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.features}>
                    <div>
                        <Monitor />
                        <section>
                            <h3>Tecnología a tu medida</h3>
                            <p>Encuentra tu próximo equipo.</p>
                        </section>
                    </div>
                    <div>
                        <ShieldCheck />
                        <section>
                            <h3>Compra simulada</h3>
                            <p>Demostración académica sin cobros reales.</p>
                        </section>
                    </div>
                    <div>
                        <Headphones />
                        <section>
                            <h3>Estamos para ayudarte</h3>
                            <Link to="/soporte">Contacta con soporte.</Link>
                        </section>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <div>
                        <h2>Tech<span>Store</span></h2>
                        <p>Tecnología a tu alcance.</p>
                    </div>
                    <p>© 2026 TechStore · Colombia</p>
                </div>
            </div>
        </footer>
    );
}
