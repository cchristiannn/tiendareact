import { Item } from '../Item/Item';
import styles from './ItemList.module.css';

export function ItemList({ productos }) {
  return (
    <div className={styles.grilla}>
      {productos.map((prod) => (
        <div className={styles.celda} key={prod.id}>
          <Item {...prod} />
        </div>
      ))}
    </div>
  );
}
