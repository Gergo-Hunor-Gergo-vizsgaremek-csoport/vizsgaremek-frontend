export interface PeldanyWriteDto {
    typeId: string;
    parentId?: string;
    felelosId: string;
    description?: string;
    serialNumber:string;
    locationId: string;
    addDate: string;
    manufacturingDate?: string;
    isHibas: boolean;
    isSelejt: boolean;
    isSelejtSugg: boolean;
    selejtedDate?: string;
}