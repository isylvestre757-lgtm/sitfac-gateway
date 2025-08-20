import { ISortie } from 'app/shared/model/sortie.model';

export interface IFactureIndivSortie {
    id?: number;
    factureIndivId?: number;
    sortie?: ISortie;
}

export class FactureIndivSortie implements IFactureIndivSortie {
    constructor(public id?: number, public factureIndivId?: number, public sortie?: ISortie) {}
}
