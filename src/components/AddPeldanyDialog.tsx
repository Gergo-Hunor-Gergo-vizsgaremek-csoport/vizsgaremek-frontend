import styles from "./AddPeldanyDialog.module.scss";
import {useState} from "react";
import type {ChangeEvent} from "react";
import {useContainer} from "../services/ServiceContext.tsx";
import {PeldanyService} from "../services/PeldanyService.ts";
import type {PeldanyWriteDto} from "../dtos/PeldanyWriteDto.ts";

interface AddPeldanyDialogProps {
    isOpen: boolean;
    setIsOpen: (newvalue:boolean) => void;
}

export function AddPeldanyDialog({isOpen,setIsOpen}: AddPeldanyDialogProps) {
    const services = useContainer();
    const peldanyservice = services.get(PeldanyService);
    const [parentId, setParentId] = useState<string>("");
    const [felelosId, setFelelosId] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [location, setLocation] = useState<string>("");
    const addDate = new Date();
    const [manufacturingDate, setManufacturingDate]= useState<Date>(new Date());
    const [isHibas, setIsHibas] = useState<boolean>(false);
    const [isSelejt, setIsSelejt] = useState<boolean>(false);
    const [suggIsSelejt, setSuggIsSelejt] = useState<boolean>(false);
    const [selejtDate, setSelejtDate]= useState<Date>(new Date());

    async function AddPeldany()
    {
        let dto: PeldanyWriteDto = {
            typeId: "",
            parentId: parentId,
            felelosId: felelosId,
            description: description,
            locatinon: location,
            addDate: addDate,
            manufacturingDate: manufacturingDate,
            isHibas: isHibas,
            isSelejt: isSelejt,
            isSelejtSugg: suggIsSelejt,
            selejtDate: selejtDate
        }
        await peldanyservice.create(dto);
        setIsOpen(false);
    }

    async function SetSelejtes(e:ChangeEvent<HTMLInputElement>)
    {
        setIsSelejt(e.currentTarget.checked);
    }

    async function SetHibas(e:ChangeEvent<HTMLInputElement>)
    {
        setIsHibas(e.currentTarget.checked);
    }

    async function SetSuggSelejtes(e:ChangeEvent<HTMLInputElement>)
    {
        setSuggIsSelejt(e.currentTarget.checked);
    }

    async function ConvertToMDate(e:ChangeEvent<HTMLInputElement>)
    {
        setManufacturingDate(new Date(`${e}`));
    }

    async function ConvertToSelejtDate(e:ChangeEvent<HTMLInputElement>)
    {
        setSelejtDate(new Date(`${e}`));
    }

    return (
        <dialog open={isOpen} className={styles.root} onClose={() =>setIsOpen(false)} closedby={"any"}>
            <h1>Új példány hozzáadása</h1>
            <div className={styles.addPeldanyDiv}>
                <input value={parentId} onChange={e => setParentId(e.currentTarget.value)} placeholder={"Készlet azonosító"}/><br/>
                <input value={felelosId} onChange={e => setFelelosId(e.currentTarget.value)} placeholder={"Felelős azonosító"}/><br/>
                <input value={description} onChange={e => setDescription(e.currentTarget.value)} placeholder={"Leírás"}/><br/>
                <input value={location} onChange={e => setLocation(e.currentTarget.value)} placeholder={"Helyszín azonosító"}/><br/>
                <input type={"date"} value={manufacturingDate.toString()} onChange={e => ConvertToMDate(e)} placeholder={"Gyártás dátuma"}/><br/>
                <label><input type={"checkbox"} onChange={e=> SetHibas(e)} checked={isHibas}/>Hibás termék</label><br/>
                <label><input type={"checkbox"} onChange={e=> SetSelejtes(e)} checked={isSelejt}/>Selejtezésre szánt termék</label><br/>
                <label><input type={"checkbox"} onChange={e=> SetSuggSelejtes(e)} checked={suggIsSelejt}/>Selejtezésre javasolt termék</label><br/>
                <input type={"date"} value={selejtDate.toString()} onChange={e => ConvertToSelejtDate(e)} placeholder={"Selejtezés dátuma"}/><br/>
                <button onClick={AddPeldany} className={styles.submitButton}>Hozzáadás</button>
            </div>
        </dialog>
    )
}