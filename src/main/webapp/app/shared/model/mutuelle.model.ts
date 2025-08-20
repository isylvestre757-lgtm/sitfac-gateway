import { Moment } from 'moment';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { IStructure } from 'app/shared/model/structure.model';

export interface IMutuelle {
    id?: number;
    sigle?: string;
    populationCible?: number;
    populationTotale?: number;
    dateAgrement?: Moment;
    numeroAgrement?: string;
    categorie?: ITableValeur;
    champIntervention?: ITableValeur;
    structureFaitiere?: IStructure;
    structure?: IStructure;
    typeOrganisation?: ITableValeur;
    adresse?: string;
    telephone?: string;
    email?: string;
    populationcommune?: number;
}

export class Mutuelle implements IMutuelle {
    constructor(
        public id?: number,
        public sigle?: string,
        public populationCible?: number,
        public populationTotale?: number,
        public dateAgrement?: Moment,
        public numeroAgrement?: string,
        public categorie?: ITableValeur,
        public champIntervention?: ITableValeur,
        public structureFaitiere?: IStructure,
        public structure?: IStructure,
        public typeOrganisation?: ITableValeur,
        public adresse?: string,
        public telephone?: string,
        public email?: string,
        public populationcommune?: number
    ) {}
}
