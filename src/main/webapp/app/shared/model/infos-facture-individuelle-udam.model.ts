import { Moment } from 'moment';
import { IUniteprestationPrestation } from './uniteprestation-prestation.model';
import { IClient } from './client.model';
import { InfosRegimeAdhesion } from './infos-regime-adhesion';
import { FactureIndividuel } from './facture-individuel.model';
import { ITypeBeneficiaire } from './type-beneficiaire.model';
import { Forfait } from './forfait.model';
import { IPaquetSoinsUnitePrestation } from './paquet-soins-unite-prestation.model';

export const enum TypePiece {
    CIN = 'CIN',
    PASSEPORT = 'PASSEPORT'
}

export interface IInfosFactureIndividuelleUdam {
    idAssure?: number;
    codeAssure?: string;
    prenom?: string;
    nom?: string;
    profession?: string;
    dateNaissance?: Moment;
    lieuNaissance?: string;
    adresse?: string;
    telephone?: string;
    piece?: string;
    typePiece?: TypePiece;
    immatriculation?: string;
    email?: string;
    genre?: string;
    activitePrincipal?: string;
    typeBeneficiaireId?: number;
    categorieBenefId?: number;
    typeBeneficiaire?: string;
    categorieBenef?: string;
    typeBenef?: ITypeBeneficiaire;
    dateDebutCotisation?: Moment;
    dateFinCotisation?: Moment;
    regime?: string;
    periodeCouverture?: string;
    structureAffiliationId?: number;
    structureAffiliation?: string;
    conventionId?: number;
    convention?: string;
    typeFacturation?: string;
    dateFinConvention?: Moment;
    montant?: number;
    forConv?: Forfait[];
    upps?: IUniteprestationPrestation[];
    psup?: IPaquetSoinsUnitePrestation[];
    msgErreur?: string;
    client?: IClient;
    nbreRegime?: number;
    choixRegime?: string;
    infosRegimes?: InfosRegimeAdhesion[];
    factureIndividuelle?: FactureIndividuel;
    estGratuit?: boolean;
}

export class InfosFactureIndividuelleUdam implements IInfosFactureIndividuelleUdam {
    constructor(
        public idAssure?: number,
        public codeAssure?: string,
        public ina?: string,
        public prenom?: string,
        public nom?: string,
        public profession?: string,
        public dateNaissance?: Moment,
        public lieuNaissance?: string,
        public adresse?: string,
        public telephone?: string,
        public piece?: string,
        public typePiece?: TypePiece,
        public immatriculation?: string,
        public email?: string,
        public genre?: string,
        public activitePrincipal?: string,
        public typeBeneficiaireId?: number,
        public structureAffiliation?: string,
        public typeBeneficiaire?: string,
        public categorieBenef?: string,
        public typeBenef?: ITypeBeneficiaire,
        public dateDebutCotisation?: Moment,
        public dateFinCotisation?: Moment,
        public regime?: string,
        public periodeCouverture?: string,
        public structureAffiliationId?: number,
        public conventionId?: number,
        public convention?: string,
        public typeFacturation?: string,
        public dateFinConvention?: Moment,
        public montant?: number,
        public forConv?: Forfait[],
        public upps?: IUniteprestationPrestation[],
        public psup?: IPaquetSoinsUnitePrestation[],
        public msgErreur?: string,
        public client?: IClient,
        public nbreRegime?: number,
        public choixRegime?: string,
        public infosRegimes?: InfosRegimeAdhesion[],
        public estGratuit?: boolean
    ) {}
}
