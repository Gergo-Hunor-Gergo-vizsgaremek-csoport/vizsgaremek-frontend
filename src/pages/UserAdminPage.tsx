import {NavBar} from "../components/NavBar.tsx";
import {UserService} from "../services/UserService";
import {useContainer} from "../services/ServiceContext.tsx";
import {Container} from "inversify";
import styles from "./UserAdminPage.module.scss";
import type {UserReadDto} from "../dtos/UserReadDto.ts";
import {useEffect, useState} from "react";
import {useNavigate} from "react-router";
import {AddUserDialog} from "../components/AddUserDialog.tsx";
import {type ColumnDef,CustomDataGrid} from "../components/CustomDataGrid.tsx";


const userColumns:ColumnDef<UserReadDto>[] =[
    {
        id: "username",
        header: "Felhasználónév",
        accessorKey: "username"
    },
    {
        id: "email",
        header: "Email",
        accessorKey:"email"
    },
    {
        id: "sysAdmin",
        header: "RendszerAdmin",
        accessorKey: "isSysAdmin",
        width: "10%",
        cell: row =>  (row.isSysAdmin)?<i className={`material-icons ${styles.checkMarkIcon}`}>check_circle</i>:<i className={`material-icons ${styles.cancelIcon}`}>cancel</i>
    },
    {
        id: "deviceAdmin",
        header: "Eszköz Admin",
        accessorKey: "isDeviceAdmin",
        width: "10%",
        cell: row =>  (row.isDeviceAdmin)?<i className={`material-icons ${styles.checkMarkIcon}`}>check_circle</i>:<i className={`material-icons ${styles.cancelIcon}`}>cancel</i>

    },
    {
        id: "userAdmin",
        header: "Felhasználó Admin",
        accessorKey: "isUserAdmin",
        width: "10%",
        cell: row =>  (row.isUserAdmin)?<i className={`material-icons ${styles.checkMarkIcon}`}>check_circle</i>:<i className={`material-icons ${styles.cancelIcon}`}>cancel</i>

    }
]


export function UserAdminPage() {
    const services: Container = useContainer();
    const userService: UserService = services.get(UserService);
    const [data,setdata] = useState<UserReadDto[] | null>();

    const [searchquery, setSearchquery] = useState("");
    const [pagenum, setPagenum] = useState(1);
    const [maxPage, setMaxPage] = useState(1);


    const [isOpen, setIsOpen] = useState(false);    //add user dialog

    const navigate = useNavigate();


    const LIMIT = 10;
    async function Load()
    {
        let count = await userService.searchCount(searchquery);
        let newmax = Math.ceil(count / LIMIT);
        setMaxPage(newmax);
        if (count === 0)
        {
            return;
        }
        if (pagenum > newmax) {
            setPagenum(newmax);
        }

        let result = await userService.search(searchquery,LIMIT,LIMIT*(pagenum-1));
        setdata(result);
    }

    useEffect(() => {
        Load();
    }, [searchquery, pagenum, isOpen]);

    function UserClick(id:string)
    {
        navigate(`/User/${id}`);
    }

    return (
        <>
        <NavBar onSearchQueryChange={setSearchquery} />

            {
                    (data)?
                <CustomDataGrid caption={"Felhasználók"} data={data} columns={userColumns} pageNumber={pagenum} setPageNumber={setPagenum} maxPageNumber={maxPage} clickEvent={UserClick} keyField={"id"}/>
                        :
                        <p>Betöltés...</p>
                }
            <div className={styles.buttonDiv}>
                <button className={styles.addUserButton} onClick={() => setIsOpen(true)}>Felhasználó hozzáadása</button>
            </div>
            <AddUserDialog isOpen={isOpen} setIsOpen={setIsOpen}></AddUserDialog>
        </>
    )
}