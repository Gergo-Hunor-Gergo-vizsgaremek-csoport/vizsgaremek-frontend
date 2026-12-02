import {useEffect, useState} from "react";
import {Container} from "inversify";
import {useContainer} from "../services/ServiceContext.tsx";
import styles from "./PeldanyPage.module.scss";
import {PeldanyService} from "../services/PeldanyService.ts";
import type {PeldanyReadDto} from "../dtos/PeldanyReadDto.ts";
import {useParams, useNavigate} from "react-router";
import {NavBar} from "../components/NavBar.tsx";
import {DataGrid} from "../components/DataGrid.tsx";
import {AddPeldanyDialog} from "../components/AddPeldanyDialog.tsx";

export function PeldanyPage()
{
    const services: Container = useContainer();
    const {peldanyTypeId} = useParams();
    const peldanyService = services.get(PeldanyService);
    const [data, setData] = useState<PeldanyReadDto[] | null>();
    const navigate = useNavigate();
    const [pageNumber, setPageNumber] = useState(1);
    const [maxPage, setMaxPage] =useState(1);
    const [isOpen, setIsOpen] = useState(false);
    const limit:number = 24;

    async function Load() {
        console.log("Kapott paraméter az URL-ből:", peldanyTypeId);
        if (!peldanyTypeId)
        {
            return;
        }

        try {
            let result = await peldanyService.getByTypeId(peldanyTypeId, limit, limit * (pageNumber - 1));
            console.log("API válasz:", result);
            setData(result);

            let allPeldany = await peldanyService.peldanyCounter(peldanyTypeId);
            setMaxPage(Math.ceil(allPeldany / limit));
        } catch (error) {
            console.error("Hiba a lekérés során:", error);
        }
    }

    useEffect(() => {
        console.log("Fut a cuccos!");
        if (!isOpen)
        {
            Load();
        }
    }, [pageNumber, isOpen]);

    function ClickedOnSingle(id:string)
    {
        console.log(id);
        navigate(`/single/${id}`);
    }

    return (
        <>
            <NavBar onSearchQueryChange={()=>{}} />
            {
                (data && data !== null)?
                    <DataGrid caption={"Single példány"} data={data} clickEvent={ClickedOnSingle} pageNumber={pageNumber} maxPageNumber={maxPage} setPageNumber={setPageNumber} showColums={[true,false,true, true, false, false, false, false, false, false, false, false, false, false]}/>
                    :
                    <p>Betöltés...</p>
            }
            <div className={styles.buttonDiv}>
                <button className={styles.addPeldanyButton} onClick={() => setIsOpen(true)}>Példány hozzáadása</button>
            </div>
            <AddPeldanyDialog isOpen={isOpen} setIsOpen={setIsOpen} typeId={peldanyTypeId}></AddPeldanyDialog>
        </>
    )
}