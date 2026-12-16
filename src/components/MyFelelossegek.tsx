import styles from "./MyFelelossegek.module.scss";
import {type ColumnDef,CustomDataGrid} from "./CustomDataGrid.tsx";
import {useContainer} from "../services/ServiceContext.tsx";
import {UserService} from "../services/UserService.ts";
import {useEffect, useState} from "react";
import type {PeldanyReadDto} from "../dtos/PeldanyReadDto.ts";

const felelossegColumns: ColumnDef<PeldanyReadDto>[] = [
    {
        id: "type",
        header: "Típus",
        accessorKey: "typeName"
    },
    {
        id: "serialnumber",
        header: "Sorozatszám",
        accessorKey: "serialNumber"
    },
    {
        id: "description",
        header: "Leírás",
        accessorKey: "description",
        width: "50%"
    },
];



export function MyFelelossegek() {
    const services = useContainer();
    const userservice = services.get(UserService);
    const [data,setData] = useState<PeldanyReadDto[]>([]);


    async function Load(){
        let result = await userservice.getMyFelelossegek();
        setData(result);
    }

    useEffect(()=>{
        Load();
    })


return (
    <CustomDataGrid caption={"Felelősségeim"} data={data} columns={felelossegColumns} pageNumber={1} setPageNumber={()=>{}} maxPageNumber={1} keyField={"id"}/>
)
}