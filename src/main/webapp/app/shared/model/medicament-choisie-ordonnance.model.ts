import { IMedicament } from './medicament.model';

export interface IMedicamentChoisieOrdonnance {
    medicament?: IMedicament;
    montant?: number;
    qte?: number;
    posologie?: string;
}

export class MedicamentChoisieOrdonnance implements IMedicamentChoisieOrdonnance {
    constructor(public medicament?: IMedicament, public montant?: number, public qte?: number, public posologie?: string) {}
}
