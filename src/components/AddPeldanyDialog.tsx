import styles from "./AddPeldanyDialog.module.scss";
import {useState} from "react";
import type {ChangeEvent} from "react";
import {useContainer} from "../services/ServiceContext.tsx";
import {PeldanyService} from "../services/PeldanyService.ts";
import type {PeldanyWriteDto} from "../dtos/PeldanyWriteDto.ts";
import type {PeldanyReadDto} from "../dtos/PeldanyReadDto.ts";

interface AddPeldanyDialogProps {
    isOpen: boolean;
    setIsOpen: (newvalue:boolean) => void;
    typeId: PeldanyReadDto['typeId'] | undefined;
}

function formatDateForInput(date: Date): string {
    if (!date || isNaN(date.getTime())) {
        return "";
    }
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export function AddPeldanyDialog({isOpen,setIsOpen, typeId}: AddPeldanyDialogProps) {
    const services = useContainer();
    const peldanyservice = services.get(PeldanyService);

    const [serialNumber, setSerialNumber] = useState<string>("");
    const [parentId, setParentId] = useState<string>("");
    const [felelosId, setFelelosId] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [location, setLocation] = useState<string>("");
    const addDate = new Date();
    const [manufacturingDate, setManufacturingDate]= useState<Date>(new Date());
    const [isHibas, setIsHibas] = useState<boolean>(false);
    const [isSelejt, setIsSelejt] = useState<boolean>(false);
    const [suggIsSelejt, setSuggIsSelejt] = useState<boolean>(false);
    const [selejtedDate, setSelejtedDate]= useState<Date>(new Date());

    function Checked()
    {
        let approved:boolean = true;

        return approved;
    }

    async function AddPeldany()
    {
        if(typeId && Checked())
        {
            let dto: PeldanyWriteDto = {
                typeId: typeId,
                parentId: parentId,
                felelosId: felelosId,
                description: description,
                serialNumber: serialNumber,
                locationId: location,
                addDate: addDate.toISOString(),
                isHibas: isHibas,
                isSelejt: isSelejt,
                isSelejtSugg: suggIsSelejt,
                ...(parentId.trim() !== "" && { parentId: parentId.trim() }),
                ...(description.trim() !== "" && { description: description.trim() }),
                ...(!isNaN(manufacturingDate.getTime()) && {manufacturingDate: `${formatDateForInput(manufacturingDate)}T00:00:00Z`}),
                ...(isSelejt && !isNaN(selejtedDate.getTime()) && {selejtDate: `${formatDateForInput(selejtedDate)}T00:00:00Z`}),
            }
            await peldanyservice.post(dto);
            setIsOpen(false);
        }
    }

    function SetSelejtes(e:ChangeEvent<HTMLInputElement>)
    {
        setIsSelejt(e.currentTarget.checked);
    }

    function SetHibas(e:ChangeEvent<HTMLInputElement>)
    {
        setIsHibas(e.currentTarget.checked);
    }

    function SetSuggSelejtes(e:ChangeEvent<HTMLInputElement>)
    {
        setSuggIsSelejt(e.currentTarget.checked);
    }

    function ConvertToMDate(e: ChangeEvent<HTMLInputElement>) {
        setManufacturingDate(new Date(e.currentTarget.value));
    }

    function ConvertToSelejtDate(e: ChangeEvent<HTMLInputElement>) {
        setSelejtedDate(new Date(e.currentTarget.value));
    }

    return (
        <dialog open={isOpen} className={styles.root} onClose={() =>setIsOpen(false)} closedby={"any"}>
            <h1>Új példány hozzáadása</h1>
            <div className={styles.addPeldanyDiv}>
                <input value={parentId} onChange={e => setParentId(e.currentTarget.value)} placeholder={"Készlet azonosító"}/><br/>
                <input value={felelosId} onChange={e => setFelelosId(e.currentTarget.value)} placeholder={"Felelős azonosító"}/><br/>
                <input value={description} onChange={e => setDescription(e.currentTarget.value)} placeholder={"Leírás"}/><br/>
                <input value={location} onChange={e => setLocation(e.currentTarget.value)} placeholder={"Helyszín azonosító"}/><br/>
                <input value={serialNumber} onChange={e => setSerialNumber(e.currentTarget.value)} placeholder={"Szériaszám"}/><br/>
                <input type={"date"} value={formatDateForInput(manufacturingDate)} onChange={e => ConvertToMDate(e)} placeholder={"Gyártás dátuma"}/><br/>
                <label><input type={"checkbox"} onChange={e=> SetHibas(e)} checked={isHibas}/>Hibás termék</label><br/>
                <label><input type={"checkbox"} onChange={e=> SetSelejtes(e)} checked={isSelejt}/>Selejtezésre szánt termék</label><br/>
                <label><input type={"checkbox"} onChange={e=> SetSuggSelejtes(e)} checked={suggIsSelejt}/>Selejtezésre javasolt termék</label><br/>
                <input type={"date"} value={formatDateForInput(selejtedDate)} onChange={e => ConvertToSelejtDate(e)} placeholder={"Selejtezés dátuma"}/><br/>
                <button onClick={AddPeldany} className={styles.submitButton}>Hozzáadás</button>
            </div>
        </dialog>
    )
}