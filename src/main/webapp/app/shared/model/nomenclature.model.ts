import { IMedicament } from 'app/shared/model//medicament.model';

export interface INomenclature {
    id?: number;
    code?: string;
    libelle?: string;
    medicament?: IMedicament;
}

export class Nomenclature implements INomenclature {
    constructor(public id?: number, public code?: string, public libelle?: string, public medicament?: IMedicament) {}
}
