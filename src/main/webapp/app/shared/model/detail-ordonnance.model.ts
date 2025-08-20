import { IOrdonnance } from 'app/shared/model/ordonnance.model';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';

export interface IDetailOrdonnance {
    id?: number;
    ordonnance?: IOrdonnance;
    factureIndividuel?: IFactureIndividuel;
}

export class DetailOrdonnance implements IDetailOrdonnance {
    constructor(public id?: number, public ordonnance?: IOrdonnance, public factureIndividuel?: IFactureIndividuel) {}
}
