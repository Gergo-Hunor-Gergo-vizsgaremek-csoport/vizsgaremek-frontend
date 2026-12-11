import styles from "./CustomDataGrid.module.scss";
import type {ReactNode} from "react";

export interface ColumnDef<T> {
    id: string;
    header: ReactNode;
    accessorKey?: keyof T;
    cell?: (row: T) => ReactNode;
    width?: string;
}

interface CustomDataGridProps<T> {
    data: T[];
    columns: ColumnDef<T>[];
    keyField: keyof T;
}

/*
interface User {
    id: number;
    name: string;
    email: string;
    role: 'Admin' | 'Editor' | 'Viewer';
    quantity: number;
}

const sampleUsers: User[] = [
    { id: 1, name: 'Alice Meyer', email: 'alice@example.com', role: 'Admin', quantity: 2 },
    { id: 2, name: 'Ben Carter', email: 'ben@example.com', role: 'Viewer', quantity: 4 },
];

const userColumns: ColumnDef<User>[] = [
    {
        id: 'name',
        header: 'Full Name',
        accessorKey: 'name',
        width: '25%',
    },
    {
        id: 'email',
        header: 'Email Address',
        accessorKey: 'email',
    },
    {
        id: 'status',
        header: 'Status',
        cell: (row) => (
            <>
                <div className={styles.progressTrack}>
                    <div className={styles.progressFill} style={{width:(100*row.quantity/5)+'%'}}/>
            </div>
            </>
        ),
    },
    {
        id: 'actions',
        header: 'Actions',
        // Custom cell without an accessorKey
        cell: (row) => (
            <button onClick={() => alert(`Editing ${row.name}`)}>
                Edit
            </button>
        ),
    },
];

export default function UserTable() {
    return <CustomDataGrid data={sampleUsers} columns={userColumns} keyField="id" />;
}*/



export function CustomDataGrid<T>({ data, columns, keyField }: CustomDataGridProps<T>) {
    return (
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    {columns.map((col) => (
                        <th
                            key={col.id}
                            style={{
                                width: col.width,
                                textAlign: 'left',
                                padding: '12px',
                                borderBottom: '2px solid #e2e8f0',
                            }}
                        >
                            {col.header}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {data.map((row) => (
                    <tr
                        key={String(row[keyField])}
                        style={{ borderBottom: '1px solid #e2e8f0' }}
                    >
                        {columns.map((col) => (
                            <td key={col.id} style={{ padding: '12px' }}>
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
    );
}