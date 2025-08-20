import { Moment } from 'moment';

export interface IEnrolUser {
    id?: number;
    numeroEnrolement?: string;
    dateEnrolement?: Moment;
    userEnrolementId?: number;
    structureId?: number;
    numeroLecteurCarte?: string;
    numeroLecteurEmpreinte?: string;
    modeLecture?: string;
    modeIdentification?: string;
    typePiece?: string;
    numeroPiece?: string;
    dataObject?: string;
    etat?: string;

    login?: string;

    prenom?: string;

    nom?: string;

    genre?: string;

    dateNaissance?: string;

    adresse?: string;

    dateExpiration?: string;

    dateDelivrance?: string;
}

export class EnrolUser implements IEnrolUser {
    constructor(
        public id?: number,
        public numeroEnrolement?: string,
        public dateEnrolement?: Moment,
        public userEnrolementId?: number,
        public structureId?: number,
        public numeroLecteurCarte?: string,
        public numeroLecteurEmpreinte?: string,
        public modeLecture?: string,
        public modeIdentification?: string,
        public typePiece?: string,
        public numeroPiece?: string,
        public dataObject?: string,
        public etat?: string,
        public login?: string,
        public prenom?: string,
        public nom?: string,
        public genre?: string,
        public dateNaissance?: string,
        public adresse?: string,
        public dateExpiration?: string,
        public dateDelivrance?: string
    ) {}
}
