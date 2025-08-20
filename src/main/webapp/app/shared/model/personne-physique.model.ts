import { Moment } from 'moment';

export const enum TypePiece {
    CIN = 'CIN',
    PASSEPORT = 'PASSEPORT'
}

export interface IPersonnePhysique {
    id?: number;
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
    datePEC?: string;
    code?: any;
    typeBeneficiaire?: string;
    sexe?: string;
}

export class PersonnePhysique implements IPersonnePhysique {
    constructor(
        public id?: number,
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
        public genre?: string
    ) {}
}
