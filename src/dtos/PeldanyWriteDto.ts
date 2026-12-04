export interface PeldanyWriteDto {
    typeId: string;
    parentId?: string;
    felelosId: string;
    description?: string;
    locationId: string;
    addDate: Date;
    manufacturingDate?: Date;
    isHibas?: boolean;
    isSelejt?: boolean;
    isSelejtSugg?: boolean;
    selejtDate?: Date;
}