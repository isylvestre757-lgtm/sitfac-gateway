import { Moment } from 'moment';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';

export interface IFactureIndividuelRejet {
    id?: number;
    commentaire?: string;
    dateRejet?: Moment;
    factureIndividuel?: IFactureIndividuel;
    motifRejetFacture?: IMotifRejetFacture;
}

export class FactureIndividuelRejet implements IFactureIndividuelRejet {
    constructor(
        public id?: number,
        public commentaire?: string,
        public dateRejet?: Moment,
        public factureIndividuel?: IFactureIndividuel,
        public motifRejetFacture?: IMotifRejetFacture
    ) {}
}
