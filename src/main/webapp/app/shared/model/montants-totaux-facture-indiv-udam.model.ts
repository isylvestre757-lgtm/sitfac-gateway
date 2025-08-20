import { ISortie } from 'app/shared/model/sortie.model';

export interface IMontantsTotauxFactureIndivUdam {
    mntTotal?: number;
    ticketModerateur?: number;
    tiersPayant?: number;
}

export class MontantsTotauxFactureIndivUdam implements IMontantsTotauxFactureIndivUdam {
    constructor(public mntTotal?: number, public ticketModerateur?: number, public tiersPayant?: number) {}
}
