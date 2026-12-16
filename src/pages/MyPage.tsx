import styles from "./MyPage.module.scss"
import {NavBar} from "../components/NavBar.tsx";
import * as React from "react";
import {type RefObject, useEffect, useRef, useState} from "react";
import {MyRendelesek} from "../components/MyRendelesek.tsx";
import {MyKolcsonzesek} from "../components/MyKolcsonzesek.tsx";
import {useContainer} from "../services/ServiceContext.tsx";
import {UserService} from "../services/UserService.ts";

export function MyPage()
{

    const rendeleseimRef = useRef<HTMLButtonElement>(null);
    const kolcsonzeseimRef = useRef<HTMLButtonElement>(null);
    const felelossegeimRef = useRef<HTMLButtonElement>(null);
    const buttonRefs :RefObject<HTMLButtonElement | null>[] = [rendeleseimRef,kolcsonzeseimRef,felelossegeimRef];

    const indicatorRef = useRef<HTMLDivElement>(null);

    const [activeIndex, setActiveIndex] = useState(0);

    const pages = [<MyRendelesek/>,<MyKolcsonzesek/>];

    const services = useContainer();
    const userservice = services.get(UserService);

    useEffect(() => {

        const updateIndicator = () => {
            const button = buttonRefs[activeIndex].current;
            if (!button || !indicatorRef.current) return;


            indicatorRef.current.style.width = `${button.offsetWidth}px`;
            indicatorRef.current.style.transform = `translateX(${button.offsetLeft}px)`;
        }

        updateIndicator();
        console.log(activeIndex);
    }, [activeIndex]);



    async function Logout()
    {
        await userservice.logout();
        document.location.reload();
    }

    return(
        <>
         <NavBar/>
            <div className={styles.menu}>
                <div ref={indicatorRef} className={`${styles.menuIndicator}`}></div>
                <button onClick={() =>setActiveIndex(0)} ref={rendeleseimRef} className={styles.menubutton}>Rendeléseim</button>
                <button onClick={() =>setActiveIndex(1)} ref={kolcsonzeseimRef} className={styles.menubutton}>Kölcsönzéseim</button>
                <button onClick={() =>setActiveIndex(2)} ref={felelossegeimRef} className={styles.menubutton}>Felelősségeim</button>

                <button onClick={Logout} className={styles.menubutton}>Kijelentkezés</button>
            </div>
            {pages[activeIndex]}
        </>
    )
}