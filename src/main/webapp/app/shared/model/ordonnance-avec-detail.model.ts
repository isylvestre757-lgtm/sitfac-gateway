import { IFactureIndividuel } from './facture-individuel.model';
import { IDetailFactureIndivPresta } from './detail-facture-indiv-presta.model';
import { IUserInfos } from '../dto/userInfos';
import { IInfosFactureIndividuelle } from './infos-facture-individuelle.model';
import { IOrdonnance } from './ordonnance.model';
import { IDetailOrdonnanceMedic } from './detail-ordonnance-medic.model';
import { IDetailOrdonnancePresta } from './detail-ordonnance-presta.model';
import { IInfosOrdonnance } from './infos-ordonnance.model';

export interface IOrdonnanceAvecDetail {
    ordonnance?: IOrdonnance;
    medicaments?: IDetailOrdonnanceMedic[];
    prestations?: IDetailOrdonnancePresta[];
    userInfos?: IUserInfos;
    infosOrdonnance?: IInfosOrdonnance;
    natureOrdonnance?: string;
}

export class OrdonnanceAvecDetail implements IOrdonnanceAvecDetail {
    constructor(
        public fi?: IFactureIndividuel,
        public dfi?: IDetailFactureIndivPresta[],
        public userInfos?: IUserInfos,
        public infosOrdonnance?: IInfosOrdonnance,
        public natureOrdonnance?: string
    ) {}
}
