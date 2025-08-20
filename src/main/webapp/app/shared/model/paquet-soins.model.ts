export interface IPaquetSoins {
    id?: number;
    code?: string;
    libelle?: string;
    typeStructureId?: number;
    taux?: number;
}

export class PaquetSoins implements IPaquetSoins {
    constructor(public id?: number, public code?: string, public libelle?: string, public typeStructureId?: number, public taux?: number) {}
}
