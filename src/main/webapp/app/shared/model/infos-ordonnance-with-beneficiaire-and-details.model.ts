import { IOrdonnance } from './ordonnance.model';
import { IDetailOrdonnanceMedic } from './detail-ordonnance-medic.model';
import { IDetailOrdonnancePresta } from './detail-ordonnance-presta.model';
import { IPrestataire } from './prestataire.model';
import { IInfosBeneficiaireRechercheOrdonnance } from './infos-beneficiaire-recherche-ordonnance';

export interface IInfosOrdonnanceWithBeneficiaireAndDetails {
    ordonnance?: IOrdonnance;
    infosAssure?: IInfosBeneficiaireRechercheOrdonnance;
    medicaments?: IDetailOrdonnanceMedic[];
    prestations?: IDetailOrdonnancePresta[];
    prestataire?: IPrestataire;
}

export class InfosOrdonnanceWithBeneficiaireAndDetails implements IInfosOrdonnanceWithBeneficiaireAndDetails {
    constructor(
        public ordonnance?: IOrdonnance,
        public infosAssure?: IInfosBeneficiaireRechercheOrdonnance,
        public medicaments?: IDetailOrdonnanceMedic[],
        public prestations?: IDetailOrdonnancePresta[],
        public prestataire?: IPrestataire
    ) {}
}
