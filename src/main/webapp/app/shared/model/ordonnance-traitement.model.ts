import { Moment } from 'moment';
import { IOrdonnance } from './ordonnance.model';
import { Prestataire } from './prestataire.model';

export interface IOrdonnanceTraitement {
    id?: number;
    prestataireId?: number;
    prestataire?: Prestataire;
    prix?: number;
    userInsertId?: number;
    taux?: number;
    ticketModerateur?: number;
    tiersPayant?: number;
    quantiteFournie?: number;
    dateTraitement?: Moment;
    prestationMedicamentId?: number;
    prestationMedicament?: string;
    assureurId?: number;
    ordonnance?: IOrdonnance;
}

export class OrdonnanceTraitement implements IOrdonnanceTraitement {
    constructor(
        public id?: number,
        public prestataireId?: number,
        public prestataire?: Prestataire,
        public prix?: number,
        public userInsertId?: number,
        public taux?: number,
        public ticketModerateur?: number,
        public tiersPayant?: number,
        public quantiteFournie?: number,
        public dateTraitement?: Moment,
        public prestationMedicamentId?: number,
        public prestationMedicament?: string,
        public assureurId?: number,
        public ordonnance?: IOrdonnance
    ) {}
}
