import {useEffect, useState} from "react";
import {useContainer} from "../services/ServiceContext.tsx";
import {UserService} from "../services/UserService.ts";
import type {RendelesReadDto} from "../dtos/RendelesReadDto.ts";
import {NavBar} from "../components/NavBar.tsx";
import {type ColumnDef, CustomDataGrid} from "../components/CustomDataGrid.tsx";
import styles from "./MyRendelesekPage.module.scss";


export function MyRendelesekPage()
{
    const services = useContainer();
    const userservice = services.get(UserService)

    const [rendelesek,setRendelesek] = useState<RendelesReadDto[]>([]);
    async function Load()
    {
        let data = await userservice.getMyRendelesek();
        setRendelesek(data);
    }
    useEffect(() => {
        Load();
    }, []);

    const rendelesColumns: ColumnDef<RendelesReadDto>[] = [
    {
        id: 'type',
        header: 'Típus',
        accessorKey: 'typeName',
    },
    {
        id: 'date',
        header: 'Rendelés dátuma',
        accessorKey: 'date',
        cell: row => new Date(row.date).toLocaleDateString("hu")
    },
    {
        id: 'progress',
        header: 'Teljesített',
        cell: row => {
            return <>
                <div className={styles.progressTrack}>
                    <div className={styles.progressFill} style={{width:(100*row.completedQuantity/row.quantity)+'%'}}>{row.completedQuantity}/{row.quantity}</div>
                </div>
            </>
        }
    },    ]



    return(
        <>
            <NavBar/>
            <CustomDataGrid columns={rendelesColumns} pageNumber={1} setPageNumber={() => {}} maxPageNumber={1} data={rendelesek} keyField={"id"}>
            </CustomDataGrid>
        </>
    )
}