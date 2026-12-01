export interface PeldanyWriteDto {
    typeId: string;
    parentId?: string;
    felelosId: string;
    description?: string;
    locatinon: string;
    addDate: Date;
    manufacturingDate?: Date;
    isHibas: boolean;
    isSelejt: boolean;
    isSelejtSugg?: boolean;
    selejtDate?: Date;
}