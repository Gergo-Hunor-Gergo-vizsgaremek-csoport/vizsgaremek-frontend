import styles from "./CustomDataGrid.module.scss";
import {type ReactNode} from "react";
import {Pager} from "./Pager.tsx";

export interface ColumnDef<T> {
    id: string;
    header: ReactNode;
    accessorKey?: keyof T;
    cell?: (row: T) => ReactNode;
    width?: string;
}

interface CustomDataGridProps<T> {
    caption?: string;
    data: T[];
    columns: ColumnDef<T>[];
    pageNumber: number;
    setPageNumber: (pageNumber: number) => void;
    maxPageNumber: number;
    clickEvent?: (id:string) => void;
    keyField: keyof T;
}

export function CustomDataGrid<T>({ caption, data, columns, pageNumber, setPageNumber, maxPageNumber, clickEvent, keyField }: CustomDataGridProps<T>) {
    return (
        <div className={styles.root}>
            <h1>{caption}</h1>
            <div className={styles.wrapper}>
                <table>
                    <thead>
                        <tr>
                            {columns.map((col) => (
                                <th key={col.id} style={{width: col.width}}>{col.header}</th>
                            ))}
                        </tr>
                    </thead>
                <tbody>
                {data.map((row) => (
                    <tr key={String(row[keyField])} onClick={() =>clickEvent?clickEvent(String(row[keyField])):() => {}}>

                        {columns.map((col) => (
                            <td key={col.id}>
                                {col.cell
                                    ? col.cell(row)
                                    : col.accessorKey
                                        ? (row[col.accessorKey] as ReactNode)
                                        : null}
                            </td>
                        ))}

                    </tr>
                ))}
                </tbody>
            </table>
            </div>
            {(maxPageNumber > 1)?<Pager pageNumber={pageNumber} setPageNumber={setPageNumber} maxPageNumber={maxPageNumber}/>:<></>}
        </div>
    );
}