import {Container} from "inversify";
import {useContainer} from "../services/ServiceContext.tsx";
import {useParams} from "react-router";
import {useEffect, useState} from "react";
import {useNavigate} from "react-router";
import {useLocation} from "react-router";
import type {TypeReadDto} from "../dtos/TypeReadDto.ts";
import type {PeldanyReadDto} from "../dtos/PeldanyReadDto.ts";
import {PeldanyService} from "../services/PeldanyService.ts";
import {TypeService} from "../services/TypeService.ts";
import styles from "./SinglePeldanyPage.module.scss";
import {DataGrid} from "../components/DataGrid.tsx";

export function SinglePeldanyPage()
{
    const services: Container = useContainer();
    const peldanyService: PeldanyService = services.get(PeldanyService);
    const typeService: TypeService = services.get(TypeService);
    const {peldanyId} = useParams();
    const navigate = useNavigate();
    const [peldany,setPeldany] = useState<PeldanyReadDto>();
    const [peldanyType, setType] = useState<TypeReadDto>();
    const [peldanyList, setPeldanyList] = useState<PeldanyReadDto[]>([]);
    const [pageChildren, setPageChildren] = useState<PeldanyReadDto[]>([]);
    const [children, setChildren] = useState<PeldanyReadDto[]>([]);
    const [pageNumber, setPageNumber] = useState(1);
    const [maxPage, setMaxPage] =useState(1);
    const [clickedChild, setClickedChild] = useState(false);
    const childLimit:number = 10;
    const location = useLocation();
    const siblingList: PeldanyReadDto[] = location.state?.siblingList || [];

    useEffect(() => {
        console.log("Alagút az éjszaka, fut a vonat!");
        Load();
    }, [peldanyId, pageNumber]);


    async function Load()
    {
        if (!peldanyId)
        {
            return;
            console.log("Say that again!");
        }

        let result = await peldanyService.get(peldanyId);

        if (result)
        {
            setPeldany(result);

            let type = await typeService.get(result.typeId);
            setType(type);

            let count = await peldanyService.peldanyCounter(result.typeId);

            let list = await peldanyService.getByTypeId(result.typeId,count,0);
            setPeldanyList(list);

            let childrenCount = await peldanyService.childrenCounter(result.id);
            setMaxPage(Math.ceil(childrenCount / childLimit));

            let childList = await peldanyService.getChildren(result.id, childLimit, childLimit * (pageNumber - 1));
            setPageChildren(childList);

            let allChildrenList = await peldanyService.getChildren(result.id, childrenCount,0);
            setChildren(allChildrenList);
        }
    }

    function PageTurner()
    {
        if(peldany)
        {
            let place = peldanyList.map(x => x.id).indexOf(peldany.id);
            navigate(`/single/${peldanyList[place + 1].id}`, {replace: true});
        }
    }

    function PageBackTurner()
    {
        if(peldany)
        {
            let place = peldanyList.map(x => x.id).indexOf(peldany.id);
            navigate(`/single/${peldanyList[place - 1].id}`, {replace: true});
        }
    }

    function ChildPageTurner() {
        if (peldany && siblingList.length > 0) {
            const place = siblingList.findIndex(x => x.id === peldany.id);
            if (place !== -1 && place + 1 < siblingList.length) {
                navigate(`/single/${siblingList[place + 1].id}`, {
                    replace: true,
                    state: { siblingList, parentId: location.state?.parentId }
                });
            }
        }
    }

    function ChildPageBackTurner()
    {
        if (peldany && siblingList.length > 0) {
            const place = siblingList.findIndex(x => x.id === peldany.id);
            if (place !== -1 && place - 1 < siblingList.length) {
                navigate(`/single/${siblingList[place - 1].id}`, {
                    replace: true,
                    state: { siblingList, parentId: location.state?.parentId }
                });
            }
        }
    }

    function ShowParentPeldany()
    {
        if(peldany)
        {
            navigate(`/single/${peldany.parentId}`, {replace: true});
        }
    }

    function NavigetToChild(id:string)
    {
        if(peldany)
        {
            navigate(`/single/${id}`, {replace: true,
                state: {
                    siblingList: children,
                    parentId: peldany?.id
                }
            });
            setClickedChild(true);
        }
    }

    if (!peldany || !peldany.id || !peldanyType || !peldanyType.id)
    {
        return (<></>)
    }

    return (
        <div className={styles.root}>

            {!clickedChild ? (
                <header className={styles.topNavigation}>
                    <div className={styles.navButtons}>
                        <button onClick={PageBackTurner} title="Előző példány">&laquo; Előző</button>
                        <button onClick={PageTurner} title="Következő példány">Következő &raquo;</button>
                    </div>
                </header>
            ) : (
                <header className={styles.topNavigation}>
                    <div className={styles.navButtons}>
                        <button onClick={ChildPageBackTurner} title="Előző elem a kollekcióban">&laquo; Előző</button>
                        <button onClick={ChildPageTurner} title="Következő elem a kollekcióban">Következő &raquo;</button>
                    </div>
                </header>
            )}

            <main className={styles.cardContainer}>
                <div className={styles.titleSection}>
                    <h1>{peldanyType.name}</h1>

                    {peldany.parentId != null && (
                        <div className={styles.collectionBadge}>
                            <span>ℹ️ Ez a példány egy kollekció része!</span>
                        </div>
                    )}
                </div>

                <div className={styles.mainRow}>
                    <div className={styles.imageBox}>
                        <img
                            alt={peldanyType.name || "Termék képe"}
                            src={peldanyType.icon ?? "https://placehold.co/300x300/242424/888888?text=Nincs+kep"}
                        />
                    </div>

                    <div className={styles.infoColumn}>
                        <div className={styles.tableWrapper}>
                            <table>
                                <caption><h2>Description</h2></caption>
                                <thead>
                                <tr>
                                    <th>Key</th>
                                    <th>Value</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr>
                                    <th>Type</th>
                                    <td>{peldany.id}</td>
                                </tr>
                                <tr>
                                    <th>Serialnumber</th>
                                    {peldany.serialNumber === "string" ? (
                                        <td>Ismeretlen</td>
                                    ) : (
                                        <td>{peldany.serialNumber}</td>
                                    )}
                                </tr>
                                </tbody>
                            </table>
                        </div>

                        {peldany.parentId != null && (
                            <button className={styles.parentBtn} onClick={ShowParentPeldany}>
                                Parent megtekintése
                            </button>
                        )}
                    </div>
                </div>

                {children !== null && (
                    <section className={styles.collectionSection}>
                        {children ? (
                            <DataGrid
                                caption={"Kollekció"}
                                data={pageChildren}
                                clickEvent={NavigetToChild}
                                pageNumber={pageNumber}
                                maxPageNumber={maxPage}
                                setPageNumber={setPageNumber}
                                showColums={[
                                    true, false, true, true, false, false, false,
                                    false, false, false, false, false, false, false
                                ]}
                            />
                        ) : (
                            <p className={styles.loadingText}>Betöltés...</p>
                        )}
                    </section>
                )}

                <div className={styles.actionRow}>
                    <button
                        type="button"
                        className={styles.editBtn}
                        onClick={() => {
                            //módosítás logika helye
                        }}
                    >
                        Módosítás
                    </button>
                </div>

                <section className={styles.descSection}>
                    <h3>Leírás</h3>
                    <p>{peldany.description || "Nincs megadott leírás ehhez a példányhoz."}</p>
                </section>
            </main>
        </div>
    )
}