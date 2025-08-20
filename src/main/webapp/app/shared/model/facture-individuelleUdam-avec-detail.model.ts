import { IInfosFactureIndividuelleUdam } from './infos-facture-individuelle-udam.model';
import { IFactureIndividuel } from './facture-individuel.model';
import { IDetailFactureIndivPresta } from './detail-facture-indiv-presta.model';
import { IUserInfos } from '../dto/userInfos';
import { IInfosFactureIndividuelle } from './infos-facture-individuelle.model';
import { IPrestationChoisie } from './prestation-choisie.model';
import { IReferencesProduit } from './references-produit.model';
import { IClient } from './client.model';
import { IStructure } from './structure.model';
import { ITypeBeneficiaire } from './type-beneficiaire.model';
import { IForfaitChoisi } from './forfait-choisi.model';
import { IDetailFactureIndivForfait } from './detail-facture-indiv-forfait.model';

export interface IFactureIndivUdamAvecDetail {
    fi?: IFactureIndividuel;
    dfip?: IDetailFactureIndivPresta[];
    dfif?: IDetailFactureIndivForfait[];
    userInfos?: IUserInfos;
    infosFacture?: IInfosFactureIndividuelleUdam;
    forfaitsChoisis?: IForfaitChoisi[];
    client?: IClient;
    assureur?: IStructure;
    typeBeneficiaire?: ITypeBeneficiaire;
    provenance?: string;
    typeFacturation?: string;
}

export class FactureIndivUdamAvecDetail implements IFactureIndivUdamAvecDetail {
    constructor(
        public fi?: IFactureIndividuel,
        public dfip?: IDetailFactureIndivPresta[],
        public dfif?: IDetailFactureIndivForfait[],
        public userInfos?: IUserInfos,
        public infosFacture?: IInfosFactureIndividuelleUdam,
        public forfaitsChoisis?: IForfaitChoisi[],
        public prestationsChoisies?: IPrestationChoisie[],
        public client?: IClient,
        public assureur?: IStructure,
        public typeBeneficiaire?: ITypeBeneficiaire,
        public provenance?: string,
        public typeFacturation?: string
    ) {}
}
