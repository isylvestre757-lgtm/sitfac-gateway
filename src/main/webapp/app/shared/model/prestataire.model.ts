import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { ILocalite } from 'app/shared/model/localite.model';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { IPyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { IStructure } from './structure.model';

export interface IPrestataire {
    id?: number;
    code?: string;
    libelle?: string;
    contactEmail?: string;
    sigle?: string;
    adresse?: string;
    telephone?: string;
    fax?: string;
    email?: string;
    sitWeb?: string;
    horaire?: string;
    latitude?: number;
    longitude?: number;
    precision?: number;
    altitude?: number;
    contactNom?: string;
    modePrestataire?: ITableValeur;
    region?: ILocalite;
    departement?: ILocalite;
    commune?: ILocalite;
    typePrestataire?: ITypePrestataire;
    pyramideSanitaire?: IPyramideSanitaire;
    structure?: IStructure;
}

export class Prestataire implements IPrestataire {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public contactEmail?: string,
        public sigle?: string,
        public adresse?: string,
        public telephone?: string,
        public fax?: string,
        public email?: string,
        public sitWeb?: string,
        public horaire?: string,
        public latitude?: number,
        public longitude?: number,
        public precision?: number,
        public altitude?: number,
        public contactNom?: string,
        public modePrestataire?: ITableValeur,
        public region?: ILocalite,
        public departement?: ILocalite,
        public commune?: ILocalite,
        public typePrestataire?: ITypePrestataire,
        public pyramideSanitaire?: IPyramideSanitaire,
        public structure?: IStructure
    ) {}
}
