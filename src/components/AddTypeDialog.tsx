import styles from "./AddTypeDialog.module.scss";
import {useEffect, useRef, useState} from "react";
import {useContainer} from "../services/ServiceContext.tsx";
import {TypeService} from "../services/TypeService.ts";
import type {TypeWriteDto} from "../dtos/TypeWriteDto.ts"
import {ImageService} from "../services/ImageService.ts";

interface AddTypeDialogProps {
    isOpen: boolean;
    setIsOpen: (newvalue:boolean) => void;
}

export function AddTypeDialog({isOpen,setIsOpen}: AddTypeDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const services = useContainer();
    const typeservice = services.get(TypeService);
    const imageService = services.get(ImageService);

    const [name,setName] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [icon, setIcon] = useState<File | null>(null);
    const [iconUrl, setIconUrl] = useState<string| null>(null);

    const [isError, setIsError] = useState<boolean>(false);

    async function AddType()
    {
        if (!icon || description.length === 0 || name.length === 0)
        {
            setIsError(true);
            return;
        }
        setIsError(false);

        let imageId = await imageService.post(icon);

        if (!imageId){
            return;
        }

        let dto: TypeWriteDto = {
            name:name,
            description:description,
            icon: imageId
        }

        console.log(dto);

        await typeservice.post(dto);
        setIsOpen(false);
    }

    useEffect(() => {
        //set a temporary url because img wont let me pass in a file as its source

        if (!icon)
        {
            setIconUrl(null);
            return;
        }

        let url = URL.createObjectURL(icon);
        setIconUrl(url);

        //kitörli a memóriából a régi urlt ha megváltozik a file
        return () => URL.revokeObjectURL(url);
    },[icon])

    return (
        <dialog open={isOpen} className={styles.root} ref={dialogRef} onClose={() =>setIsOpen(false)} closedby={"any"}>
            <h1>Új típus hozzáadása</h1>
            <div className={styles.addTypeDiv}>
                <input value={name} onChange={e => setName(e.currentTarget.value)} placeholder={"Név"}/><br/>
                <input value={description} onChange={e => setDescription(e.currentTarget.value)} placeholder={"Leírás"}/><br/>
                <input accept={"image/jpeg,image/png,image/webp"} type={"file"} onChange={e => setIcon(e.currentTarget.files?.[0] || null)} placeholder={"Ikon"}/><br/>
                {iconUrl?<img className={styles.previewImg} src={iconUrl} />:<></>}
                <button onClick={AddType} className={styles.submitButton}>Hozzáadás</button>
                <p className={styles.errorP} style={{visibility:(isError)?"visible":"hidden"}}>Minden mező kitöltése kötelező</p>
            </div>
        </dialog>
    )
}