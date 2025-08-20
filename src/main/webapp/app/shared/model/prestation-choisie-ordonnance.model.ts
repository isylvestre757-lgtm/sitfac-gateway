import { IPrestation } from './prestation.model';

export interface IPrestationChoisieOrdonnance {
    prestation?: IPrestation;
    montant?: number;
    qte?: number;
}

export class PrestationChoisieOrdonnance implements IPrestationChoisieOrdonnance {
    constructor(public prestation?: IPrestation, public montant?: number, public qte?: number) {}
}
