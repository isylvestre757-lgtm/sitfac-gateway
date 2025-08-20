import { Moment } from 'moment';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';

export interface IFactureGlobaleRejet {
    id?: number;
    commentaire?: string;
    dateRejet?: Moment;
    factureGlobale?: IFactureGlobale;
    motifRejetFacture?: IMotifRejetFacture;
}

export class FactureGlobaleRejet implements IFactureGlobaleRejet {
    constructor(
        public id?: number,
        public commentaire?: string,
        public dateRejet?: Moment,
        public factureGlobale?: IFactureGlobale,
        public motifRejetFacture?: IMotifRejetFacture
    ) {}
}
