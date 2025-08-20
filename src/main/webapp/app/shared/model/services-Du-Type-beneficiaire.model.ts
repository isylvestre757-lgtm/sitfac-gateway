export interface IIServicesDuTypeBeneficiaire {
    forfaitsId?: number;
    forfaitsLibelle?: string;
    prestationId?: number;
    medicamentId?: number;
    tauxCouverture?: number;
    montantForfait?: number;
    ticketModerateur?: number;
    tiersPayant?: number;
}

export class IServicesDuTypeBeneficiaire implements IServicesDuTypeBeneficiaire {
    constructor(
        public forfaitsId?: number,
        public forfaitsLibelle?: string,
        public prestationId?: number,
        public medicamentId?: number,
        public tauxCouverture?: number,
        public montantForfait?: number,
        public ticketModerateur?: number,
        public tiersPayant?: number
    ) {}
}
