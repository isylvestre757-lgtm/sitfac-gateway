import { Moment } from 'moment';

export interface IConvention {
    id?: number;
    dateCreation?: Moment;
    etat?: boolean;
    denomination?: string;
    dateDebutPeriode?: Moment;
    dateFinPeriode?: Moment;
    caution?: number;
    structureAssureurId?: number;
    structurePrestataireId?: number;
}

export class Convention implements IConvention {
    constructor(
        public id?: number,
        public dateCreation?: Moment,
        public etat?: boolean,
        public denomination?: string,
        public dateDebutPeriode?: Moment,
        public dateFinPeriode?: Moment,
        public caution?: number,
        public structureAssureurId?: number,
        public structurePrestataireId?: number
    ) {
        this.etat = this.etat || false;
    }
}
