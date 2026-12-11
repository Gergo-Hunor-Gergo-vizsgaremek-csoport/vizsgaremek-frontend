import {useEffect, useState} from "react";
import {DataGrid} from "../components/DataGrid.tsx";
import {useContainer} from "../services/ServiceContext.tsx";
import {UserService} from "../services/UserService.ts";
import type {RendelesReadDto} from "../dtos/RendelesReadDto.ts";
import {NavBar} from "../components/NavBar.tsx";
import {type ColumnDef, CustomDataGrid} from "../components/CustomDataGrid.tsx";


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
        id: 'id',
        header: 'ID',
        accessorKey: 'id',
    },
    {
        id: 'typeid',
        header: 'TYPEID',
        accessorKey: 'typeId',
    },
    {
        id: 'userid',
        header: 'USERID',
        accessorKey: 'userId',
    },
    {
        id: 'date',
        header: 'Dátum',
        accessorKey: 'date',
    },
    {
        id: 'progress',
        header: 'PROGRESS',
    },    ]


    return(
        <>
            <NavBar/>
            <CustomDataGrid columns={rendelesColumns} data={rendelesek} keyField={"id"}>
            </CustomDataGrid>
        </>
    )
}