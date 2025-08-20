export interface ITraitementOrdonnance {
    id?: number;
    prestationMedicamentId?: number;
    libelle?: string;
    prix?: number;
    montant?: number;
    tauxCouverture?: number;
    tiersPayant?: number;
    ticketModerateur?: number;
    quantiteFournie?: number;
}

export class TraitementOrdonnance implements ITraitementOrdonnance {
    constructor(
        public id?: number,
        public prestationMedicamentId?: number,
        public libelle?: string,
        public prix?: number,
        public montant?: number,
        public tauxCouverture?: number,
        public tiersPayant?: number,
        public ticketModerateur?: number,
        public quantiteFournie?: number
    ) {}
}
