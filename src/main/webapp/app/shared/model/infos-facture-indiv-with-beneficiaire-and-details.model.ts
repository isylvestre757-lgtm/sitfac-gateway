import { IFactureIndividuel } from './facture-individuel.model';
import { IInfosBeneficiaireRechercheFactureIndiv } from './infos-beneficiaire-recherche-facture-indiv';

export interface IInfosFactureIndividuelWithBeneficiaireAndDetails {
    facture?: IFactureIndividuel;
    infosBeneficiaire?: IInfosBeneficiaireRechercheFactureIndiv;
    assureur?: string;
}

export class InfosFactureIndividuelWithBeneficiaireAndDetails implements IInfosFactureIndividuelWithBeneficiaireAndDetails {
    constructor(
        public facture?: IFactureIndividuel,
        public infosBeneficiaire?: IInfosBeneficiaireRechercheFactureIndiv,
        public assureur?: string
    ) {}
}
