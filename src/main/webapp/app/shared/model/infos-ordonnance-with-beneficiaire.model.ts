import { IOrdonnance } from './ordonnance.model';
import { IInfosBeneficiaireRechercheOrdonnance } from './infos-beneficiaire-recherche-ordonnance';

export interface IInfosOrdonnanceWithBeneficiaire {
    ordonnance?: IOrdonnance;
    infosAssure?: IInfosBeneficiaireRechercheOrdonnance;
}

export class InfosOrdonnanceWithBeneficiaire implements IInfosOrdonnanceWithBeneficiaire {
    constructor(public ordonnance?: IOrdonnance, public infosAssure?: IInfosBeneficiaireRechercheOrdonnance) {}
}
