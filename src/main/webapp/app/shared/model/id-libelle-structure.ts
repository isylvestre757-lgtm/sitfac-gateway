export interface IIdLibelleStructure {
    id?: number;
    libelle?: string;
}

export class IdLibelleStructure implements IIdLibelleStructure {
    constructor(public id?: number, public libelle?: string) {}
}
