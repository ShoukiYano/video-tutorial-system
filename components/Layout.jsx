/* Common component.*/
import styles from '../styles/Layout.module.css';
import NavBar from './NavBar';

export default function Layout({ children }) {
    return (
        <div className={styles.wrapper}>
            <NavBar />
            <main className={styles.container}>{children}</main>
        </div>
    );
}
