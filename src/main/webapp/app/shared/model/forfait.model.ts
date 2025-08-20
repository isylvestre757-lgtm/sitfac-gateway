export interface IForfait {
    id?: number;
    code?: string | null;
    libelle?: string | null;
    ticketModerateur?: number | null;
    montant?: number | null;
    tiersPayant?: number | null;
    taux?: number | null;
    etat?: boolean | null;
    statut?: boolean | null;
    structureId?: number;
    typeStructureId?: number;
}

export class Forfait implements IForfait {
    constructor(
        public id?: number,
        public code?: string | null,
        public libelle?: string | null,
        public montant?: number | null,
        public ticketModerateur?: number | null,
        public tiersPayant?: number | null,
        public taux?: number | null,
        public etat?: boolean | null,
        public statut?: boolean | null,
        public structureId?: number,
        public typeStructureId?: number
    ) {
        //   this.etat = this.etat ?? false;
        //   this.statut = this.statut ?? false;
    }
}

export function getForfaitIdentifier(forfait: IForfait): number | undefined {
    return forfait.id;
}
