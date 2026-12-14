import styles from "./LoginPage.module.scss"
import {useContainer} from "../services/ServiceContext.tsx";
import {UserService} from "../services/UserService.ts";
import {useState} from "react";
import {useLogin} from "../services/LoginContext.tsx";
import {useLocation, useNavigate} from "react-router";

export function LoginPage() {

    const services = useContainer();
    const {setUser} = useLogin();
    const userService:UserService = services.get(UserService)
    const [username, setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState(false);
    const navigate = useNavigate();

    const location = useLocation();

    const [showPassword, setShowPassword] = useState(false);

    async function SendLogin()
    {
        try
        {
            await userService.login(username,password);
            let loginuser = await userService.getUserFromCookie();
            setUser(loginuser);
            setError(false);

            let path = location.state?.from ?`${location.state.from.pathname}` : "/";

            navigate(path,{replace:true});
        }
        catch(e)
        {
            setError(true);
        }
    }

    return (
        <div className={styles.root}>
            <div className={styles.main}>
                <h1>Üdvözöljük az SZ-3 projekt leltármenedzselő applikálicójában!</h1>
                <h2>Kérem jelentkezzen be!</h2>
                <input className={styles.loginInput} name={"username"} value={username} onChange={(e) =>setUsername(e.currentTarget.value)} type="text" placeholder="Felhasználónév"/>
                <div className={styles.passWordWrapper}>
                <input className={styles.loginInput} name={"password"} value={password} onChange={(e) => setPassword(e.currentTarget.value)} type={(showPassword)?"text":"password"} placeholder="Jelszó" />
                    <button className={styles.showPasswordButton} onClick={()=>setShowPassword(!showPassword)}>
                        {
                            (showPassword)?
                            <i className={`material-icons`}>visibility_off</i>:
                            <i className={`material-icons`}>visibility</i>
                        }
                    </button>
                </div>
                <a>Elfelejtett jelszó?</a>
                <button onClick={SendLogin} className={styles.loginButton}>Bejelentkezés</button>
                {(error)?<p className={styles.errorP}>Helytelen felhasználónév vagy jelszó!</p>:<></>}
            </div>
        </div>
    )
}