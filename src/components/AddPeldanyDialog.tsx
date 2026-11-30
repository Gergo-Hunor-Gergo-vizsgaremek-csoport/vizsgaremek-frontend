import styles from "./AddTypeDialog.module.scss";
import {useState} from "react";
import {useContainer} from "../services/ServiceContext.tsx";
import {PeldanyService} from "../services/PeldanyService.ts";
import type {PeldanyWriteDto} from "../dtos/PeldanyWriteDto.ts";

interface AddPeldanyDialogProps {
    isOpen: boolean;
    setIsOpen: (newvalue:boolean) => void;
}

export function AddUserDialog({isOpen,setIsOpen}: AddPeldanyDialogProps) {
    const services = useContainer();
    const peldanyservice = services.get(PeldanyService);

    const [name,setName] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [icon, setIcon] = useState<string>("");

    async function AddPeldany()
    {
        let dto: PeldanyWriteDto = {
            typeId: "",
            description: "",
            addDate: new Date(),
            manufacturingDate:new Date(),
            isHibas: true,
            isSelejt: true,
            isSelejtSugg: true,
            selectedDate: new Date()
        }
        await peldanyservice.create(dto);
        setIsOpen(false);
    }

    return (
        <dialog open={isOpen} className={styles.root} onClose={() =>setIsOpen(false)} closedby={"any"}>
            <h1>Új példány hozzáadása</h1>
            <div className={styles.addTypeDiv}>
                <input value={name} onChange={e => setName(e.currentTarget.value)} placeholder={"Név"}/><br/>
                <input value={description} onChange={e => setDescription(e.currentTarget.value)} placeholder={"Leírás"}/><br/>
                <input value={icon} onChange={e => setIcon(e.currentTarget.value)} placeholder={"Ikon"}/><br/>
                <button onClick={AddPeldany} className={styles.submitButton}>Hozzáadás</button>
            </div>
        </dialog>
    )
}