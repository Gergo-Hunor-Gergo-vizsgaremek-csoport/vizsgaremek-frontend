import styles from "./NavBar.module.scss"
import {useState ,useEffect, useRef} from "react";
import {useLogin} from "../services/LoginContext.tsx";

interface NavBarProps {
    onSearchQueryChange?: (query: string) => void;
}

export function NavBar({onSearchQueryChange}: NavBarProps) {
    const menuRef = useRef<HTMLDivElement | null>(null);
    const [open, setOpen] = useState(false);
    const {user} = useLogin();

    useEffect(() => {
        if (!open) return;

        function onClick(e: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }

        document.addEventListener("mousedown", onClick);


        return () => {
            document.removeEventListener("mousedown", onClick);
        }
    },[open]);

    function SearchChange(query: string)
    {
        if (onSearchQueryChange) {
            onSearchQueryChange(query);
        }
    }

    return (
        <div className={styles.root}>
            <nav className={styles.menu}>
            <div className={styles.scroll}>
                <div className={styles.navsearch}><input className={styles.searchInput} type={"text"} onChange={e=>SearchChange(e.target.value)} placeholder={"Keresés..."}/>
                <i className={`material-icons ${styles.searchicon}`}>search</i>
                </div>

            <a className={styles.navbarItem} href={"/"}>Típusok keresése</a>
            <a className={styles.navbarItem} href={"/useradmin"}>Felhasználók</a>
            <a className={styles.navbarItem} href={"/log"}>Logok</a>
            </div>

            {
                (user)?
                    <a className={styles.personNavbarItem} href="/me"> <i className={`material-icons ${styles.personIcon}`}>person_outline</i>{user.username}</a>
                    :
                    <a className={styles.navbarItem} href={"/login"}>Bejelentkezés</a>
            }
            </nav>
        </div>
    )
}