export interface PeldanyReadDto {
    id: string;
    typeId: string;
    parentId: string;
    felelosId: string;
    locationId: string;
    description: string;
    addDate: Date;
    manufacturingDate?: Date;
    serialNumber?: string;
    isHibas: boolean;
    isSelejt: boolean;
    isSelejtSugg: boolean;
    children: PeldanyReadDto[];
    selejtDate: Date;
    typeName: string;
}