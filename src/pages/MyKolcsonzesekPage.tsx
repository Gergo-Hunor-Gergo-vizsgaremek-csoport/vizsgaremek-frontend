import {type ReactNode, useEffect, useState} from "react";
import {useContainer} from "../services/ServiceContext.tsx";
import {UserService} from "../services/UserService.ts";
import type {KolcsonzesReadDto} from "../dtos/KolcsonzesReadDto.ts";
import {NavBar} from "../components/NavBar.tsx";
import {type ColumnDef, CustomDataGrid} from "../components/CustomDataGrid.tsx";
import styles from "./MyKolcsonzesekPage.module.scss";


const kolcsonzesColumns: ColumnDef<KolcsonzesReadDto>[] = [
    {
        id: "peldanyid",
        header: "Peldanyid",
        accessorKey: "peldanyId"
    },
    {
        id: "date",
        header: "Kölcsönzés dátuma",
        accessorKey: "date",
        cell: row => new Date(row.date).toLocaleDateString("hu")
    },
    {
        id:"expirationdate",
        header: "Lejárat dátuma",
        accessorKey: "expirationDate",
        cell: row =>  ExpirationTag(new Date(row.expirationDate)),
    }
]


function ExpirationTag(expirationDate: Date): ReactNode{

    const warningDaysLeft = 5;
    const now = new Date();

    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const expiraationDateDay = new Date(expirationDate.getFullYear(), expirationDate.getMonth(), expirationDate.getDate());


    const diffDays = Math.floor((expiraationDateDay.getTime() - today.getTime())/1000/60/60/24);

    let description;

    if (diffDays < 0) {
        description = `(${Math.abs(diffDays)} napja késik)`;
    }
    else if (diffDays == 0) {
        description = `(Ma kell visszahozni)`
    }
    else{
        description = `(${diffDays} nap van hátra)`;
    }


    return <span style={{display:"inline-block"}} className = {(diffDays < 0)?styles.danger:(diffDays <= warningDaysLeft)?styles.warning:styles.ok}>
        {expirationDate.toLocaleDateString("hu")}<br></br>
        {description}
    </span>
}


export function MyKolcsonzesekPage()
{
    const services = useContainer();
    const userservice = services.get(UserService)

    const [kolcsonzesek,setkolcsonzesek] = useState<KolcsonzesReadDto[]>([]);
    async function Load()
    {
        let data = await userservice.getMyKolcsonzesek();
        setkolcsonzesek(data);
    }
    useEffect(() => {
        Load();
    }, []);

    return(
        <>
            <NavBar/>
            <CustomDataGrid caption={"Kölcsönzéseim"} data={kolcsonzesek} columns={kolcsonzesColumns} pageNumber={1} setPageNumber={()=> {}} maxPageNumber={1} keyField={"id"}/>
        </>
    )
}