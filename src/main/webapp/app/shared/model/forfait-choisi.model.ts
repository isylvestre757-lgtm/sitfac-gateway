import { IForfait } from './forfait.model';

export interface IForfaitChoisi {
    forfait?: IForfait;
    montant?: number;
    tauxCouverture?: number;
    partClient?: number;
    partAssureur?: number;
}

export class ForfaitChoisi implements IForfaitChoisi {
    constructor(
        public prestation?: IForfait,
        public montant?: number,
        public tauxCouverture?: number,
        public partClient?: number,
        public partAssureur?: number
    ) {}
}
