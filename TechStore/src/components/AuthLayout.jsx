import { Laptop } from 'lucide-react';
import styles from './AuthLayout.module.scss';

export default function AuthLayout({ children }) {
    return (
        <main className={`container ${styles.layout}`}>
            <section className={styles.promotion}>
                <span>TU SIGUIENTE GRAN IDEA</span>
                <h1>Empieza con la tecnología correcta.</h1>

                <p>
                    Crea tu espacio. Mejora tu equipo.
                    Nosotros te acompañamos.
                </p>

                <div className={styles.illustration}>
                    <Laptop size={250} strokeWidth={1} />
                </div>
            </section>

            <section className={styles.panel}>
                {children}
            </section>
        </main>
    );
}
