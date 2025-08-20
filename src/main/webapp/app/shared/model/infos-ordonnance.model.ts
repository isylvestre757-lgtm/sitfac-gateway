import { Moment } from 'moment';
import { IServiceoffertPrestation } from './serviceoffert-prestation.model';
import { IServicesByTypeBeneficiaire } from './services-by-type-beneficiaire.model';
import { ITypeBeneficiaire } from './type-beneficiaire.model';

export const enum TypePiece {
    CIN = 'CIN',
    PASSEPORT = 'PASSEPORT'
}

export interface IInfosOrdonnance {
    idAssure?: number;
    codeAssure?: string;
    ina?: string;
    prenom?: string;
    nom?: string;
    dateNaissance?: Moment;
    lieuNaissance?: string;
    adresse?: string;
    telephone?: string;
    piece?: string;
    typePiece?: TypePiece;
    immatriculation?: string;
    email?: string;
    genre?: string;
    natureOrdonnance?: string;
    profession?: string;
    typeBeneficiaireId?: number;
    typeBenefDTO?: ITypeBeneficiaire;
    dateDebutCotisation?: Moment;
    dateFinCotisation?: Moment;
    regime?: string;
    periodeCouverture?: string;
    structureAffiliationId?: number;
    structureAffiliation?: string;
    conventionId?: number;
    convention?: string;
    dateFinConvention?: Moment;
    sops?: IServiceoffertPrestation[];
    pstbsDTO?: IServicesByTypeBeneficiaire[];
    modeIdentification?: string;
    idEnrollement?: number;
}

export class InfosOrdonnance implements IInfosOrdonnance {
    constructor(
        public idAssure?: number,
        public codeAssure?: string,
        public ina?: string,
        public prenom?: string,
        public nom?: string,
        public dateNaissance?: Moment,
        public lieuNaissance?: string,
        public adresse?: string,
        public telephone?: string,
        public piece?: string,
        public typePiece?: TypePiece,
        public immatriculation?: string,
        public email?: string,
        public genre?: string,
        public natureOrdonnance?: string,
        public profession?: string,
        public typeBeneficiaireId?: number,
        public structureAffiliation?: string,
        public typeBenefDTO?: ITypeBeneficiaire,
        public dateDebutCotisation?: Moment,
        public dateFinCotisation?: Moment,
        public regime?: string,
        public periodeCouverture?: string,
        public structureAffiliationId?: number,
        public conventionId?: number,
        public convention?: string,
        public dateFinConvention?: Moment,
        public sops?: IServiceoffertPrestation[],
        public pstbsDTO?: IServicesByTypeBeneficiaire[],
        public modeIdentification?: string,
        public idEnrollement?: number
    ) {}
}
