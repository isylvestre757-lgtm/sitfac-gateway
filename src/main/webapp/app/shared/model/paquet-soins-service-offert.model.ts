import { IPaquetSoins } from 'app/shared/model/paquet-soins.model';
import { IServiceOffert } from './service-offert.model';

export interface IPaquetSoinsServiceOffert {
    id?: number;
    serviceId?: number;
    paquetSoins?: IPaquetSoins;
    tauxCouverture?: number;
    plafondActe?: number;
    plafondParPeriode?: number;
    dureePlafond?: number;
    serviceOffert?: IServiceOffert;
    selectedInConvention?: boolean;
}

export class PaquetSoinsServiceOffert implements IPaquetSoinsServiceOffert {
    constructor(
        public id?: number,
        public serviceId?: number,
        public paquetSoins?: IPaquetSoins,
        public tauxCouverture?: number,
        public plafondActe?: number,
        public plafondParPeriode?: number,
        public dureePlafond?: number,
        public serviceOffert?: IServiceOffert,
        public selectedInConvention?: boolean
    ) {}
}
