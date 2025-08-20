import { IStructure } from './structure.model';
import { IDetailOrdonnanceMedic } from './detail-ordonnance-medic.model';
import { IDetailOrdonnancePresta } from './detail-ordonnance-presta.model';
import { IInfosAdhesionsCotisation } from './infos-adhesions-cotisation';
import { Moment } from 'moment';
import { IUserInfos } from '../dto/userInfos';
import { IFactureIndividuel } from './facture-individuel.model';
import { ITypeBeneficiaire } from './type-beneficiaire.model';

//MODEL POUR LE TRAITEMENT D'UNE ORDONNANCE

export const enum EtatOrdonnance {
    GENERE = 'GENERE',
    ENCOURS = 'ENCOURS',
    TRAITE = 'TRAITE'
}

export const enum TypePiece {
    CIN = 'CIN',
    PASSEPORT = 'PASSEPORT'
}

export const enum NatureOrdonnance {
    MEDICAMENT = 'MEDICAMENT',
    PRESTATION = 'PRESTATION'
}

export interface IInfosOrdonnanceTraitement {
    numeroOrdonnance?: string;
    etatOrdonnance?: EtatOrdonnance;
    dateDelivrance?: Moment;
    prestataire?: IStructure;
    natureOrdonnance?: NatureOrdonnance;
    prenom?: string;
    nom?: string;
    dateNaissance?: Moment;
    lieuNaissance?: string;
    adresse?: number;
    telephone?: string;
    piece?: string;
    typePiece?: TypePiece;
    immatriculation?: string;
    codeAssure?: string;
    email?: string;
    genre?: string;
    adhesions?: IInfosAdhesionsCotisation[];
    dops?: IDetailOrdonnancePresta[];
    doms?: IDetailOrdonnanceMedic[];
    userInfos?: IUserInfos;
    montantTotal?: number;
    factureIndividuel?: IFactureIndividuel;
    adhesion?: IInfosAdhesionsCotisation;
    typeBenefDTO?: ITypeBeneficiaire;
}

export class InfosOrdonnanceTraitement implements IInfosOrdonnanceTraitement {
    constructor(
        public numeroOrdonnance?: string,
        public etatOrdonnance?: EtatOrdonnance,
        public dateDelivrance?: Moment,
        public prestataire?: IStructure,
        public natureOrdonnance?: NatureOrdonnance,
        public prenom?: string,
        public nom?: string,
        public dateNaissance?: Moment,
        public lieuNaissance?: string,
        public adresse?: number,
        public telephone?: string,
        public piece?: string,
        public typePiece?: TypePiece,
        public immatriculation?: string,
        public codeAssure?: string,
        public email?: string,
        public genre?: string,
        public adhesions?: IInfosAdhesionsCotisation[],
        public dops?: IDetailOrdonnancePresta[],
        public doms?: IDetailOrdonnanceMedic[],
        public userInfos?: IUserInfos,
        public montantTotal?: number,
        public factureIndividuel?: IFactureIndividuel,
        public adhesion?: IInfosAdhesionsCotisation,
        public typeBenefDTO?: ITypeBeneficiaire
    ) {}
}
