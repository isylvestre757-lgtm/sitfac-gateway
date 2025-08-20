import { IPaquetSoins } from 'app/shared/model/paquet-soins.model';
import { IUnitePrestation } from './unite-prestation.model';

export interface IPaquetSoinsUnitePrestation {
    id?: number;
    uniteId?: number;
    paquetSoin?: IPaquetSoins;
    tauxCouverture?: number;
    plafondActe?: number;
    plafondParPeriode?: number;
    dureePlafond?: number;
    unitePrestation?: IUnitePrestation;
    selectedInConvention?: boolean;
}

export class PaquetSoinsUnitePrestation implements IPaquetSoinsUnitePrestation {
    constructor(
        public id?: number,
        public uniteId?: number,
        public paquetSoins?: IPaquetSoins,
        public tauxCouverture?: number,
        public plafondActe?: number,
        public plafondParPeriode?: number,
        public dureePlafond?: number,
        public unitePrestation?: IUnitePrestation,
        public selectedInConvention?: boolean
    ) {}
}
