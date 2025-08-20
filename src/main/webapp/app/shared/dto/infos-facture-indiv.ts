import { Moment } from 'moment';

export interface IInfosFactureIndiv {
    id?: number;
    datePrestation?: Moment;
    personnePhysiqueId?: number;
    assureurId?: number;
    numero?: string;
    prenom?: string;
    nom?: string;
    assureur?: string;
    montant?: number;
    ticketModerateur?: number;
    tiersPayant?: number;
}

export class InfosFactureIndiv implements IInfosFactureIndiv {
    constructor(
        public id?: number,
        public datePrestation?: Moment,
        public personnePhysiqueId?: number,
        public assureurId?: number,
        public numero?: string,
        public prenom?: string,
        public nom?: string,
        public assureur?: string,
        public montant?: number,
        public ticketModerateur?: number,
        public tiersPayant?: number
    ) {}
}
