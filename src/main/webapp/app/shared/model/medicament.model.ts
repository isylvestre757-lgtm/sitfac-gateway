import { Moment } from 'moment';

export interface IMedicament {
    id?: number;
    nomCommercial?: string;
    dci?: string;
    dosage?: string;
    formePharmaceutique?: string;
    presentation?: string;
    prixPublic?: string;
    laboratoire?: string;
    numAutorisation?: string;
    dateAutorisation?: Moment;
}

export class Medicament implements IMedicament {
    constructor(
        public id?: number,
        public nomCommercial?: string,
        public dci?: string,
        public dosage?: string,
        public formePharmaceutique?: string,
        public presentation?: string,
        public prixPublic?: string,
        public laboratoire?: string,
        public numAutorisation?: string,
        public dateAutorisation?: Moment
    ) {}
}
