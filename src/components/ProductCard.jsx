import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Laptop, Cpu, Mouse, Monitor,
    Headphones, HardDrive, ArrowRight
} from 'lucide-react';
import { formatPrice } from '../helpers/formatPrice';
import styles from './ProductCard.module.scss';

const icons = {
    Portatiles: Laptop,
    Componentes: Cpu,
    Perifericos: Mouse,
    Monitores: Monitor,
    Audio: Headphones,
    Almacenamiento: HardDrive
};

export default function ProductCard({ product }) {
    const Icon = icons[product.categories?.name] || Cpu;
    const [failedImage, setFailedImage] = useState(null);

    return (
        <article className={styles.card}>
            <Link to={`/producto/${product.id}`}>
                <div className={styles.image}>
                    {product.image_url && failedImage !== product.image_url
                        ? <img
                            src={product.image_url}
                            alt={product.name}
                            loading="lazy"
                            onError={() => setFailedImage(product.image_url)}
                          />
                        : <Icon size={85} strokeWidth={1.2} />
                    }

                    {product.featured && (
                        <span className={styles.featured}>
                            Destacado
                        </span>
                    )}
                </div>

                <div className={styles.content}>
                    <span className={`${styles.stock} ${product.stock === 0 ? styles.soldOut : ''}`}>
                        {product.stock > 0 ? 'EN STOCK' : 'AGOTADO'}
                    </span>

                    <h3>{product.name}</h3>
                    <p>{product.description}</p>

                    <strong>{formatPrice(product.price)}</strong>

                    <div className={styles.details}>
                        Ver producto <ArrowRight size={17} />
                    </div>
                </div>
            </Link>
        </article>
    );
}
