import styles from "./NotFoundPage.module.scss";
import {NavBar} from "../components/NavBar.tsx";

export function NotFoundPage()
{
    return(
            <div className={styles.root}>
                <NavBar/>
                <div className={styles.main}>
                    <div className={styles.border}>
                        <div className={styles.message}>
                            <h1>404</h1>
                            <h2>A keresett oldal nem találhaató!</h2>
                        </div>
                    </div>
                </div>
            </div>
    )
}