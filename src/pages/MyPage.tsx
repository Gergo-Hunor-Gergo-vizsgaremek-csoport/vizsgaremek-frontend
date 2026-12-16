import styles from "./MyPage.module.scss"
import {NavBar} from "../components/NavBar.tsx";
import * as React from "react";
import {useEffect, useRef, useState} from "react";
import {MyRendelesek} from "../components/MyRendelesek.tsx";
import {MyKolcsonzesek} from "../components/MyKolcsonzesek.tsx";
import {useContainer} from "../services/ServiceContext.tsx";
import {UserService} from "../services/UserService.ts";
import {MyFelelossegek} from "../components/MyFelelossegek.tsx";

export function MyPage()
{

    const rendeleseimRef = useRef<HTMLButtonElement>(null);
    const kolcsonzeseimRef = useRef<HTMLButtonElement>(null);
    const felelossegeimRef = useRef<HTMLButtonElement>(null);

    const [activeIndex, setActiveIndex] = useState(0);

    const pages = [<MyRendelesek/>,<MyKolcsonzesek/>,<MyFelelossegek/>];

    const services = useContainer();
    const userservice = services.get(UserService);

    async function Logout()
    {
        await userservice.logout();
        document.location.reload();
    }

    useEffect(() => {
        let button = document.getElementsByClassName(styles.menubutton)[activeIndex] as HTMLButtonElement;
        button.classList.add(styles.selectedMenuButton);
        return () => {button.classList.remove(styles.selectedMenuButton);};
    },[activeIndex]);

    return(
        <>
         <NavBar/>
            <div className={styles.root}>
                <div className={styles.menu}>
                    <button onClick={() =>setActiveIndex(0)} ref={rendeleseimRef} className={styles.menubutton}>Rendeléseim</button>
                    <button onClick={() =>setActiveIndex(1)} ref={kolcsonzeseimRef} className={styles.menubutton}>Kölcsönzéseim</button>
                    <button onClick={() =>setActiveIndex(2)} ref={felelossegeimRef} className={styles.menubutton}>Felelősségeim</button>
                    <button onClick={Logout} className={`${styles.menubutton} ${styles.logoutButton}`}><i className={`material-icons ${styles.logoutIcon}`}>exit_to_app</i>Kijelentkezés</button>
                </div>
            </div>
            {pages[activeIndex]}
        </>
    )
}