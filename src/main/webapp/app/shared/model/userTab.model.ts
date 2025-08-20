import { Moment } from 'moment';

export interface IUserTab {
    prenom?: string;
    nom?: string;
    login?: string;
    last_connexion?: Moment;
    structure?: string;
    actif?: boolean;

    idUser?: number;
    role?: string;
    dateFirstConnexion?: Moment;
    dateCreation?: Moment;
    personneId?: number;
}

export class UserTab implements IUserTab {
    constructor(
        public prenom?: string,
        public nom?: string,
        public login?: string,
        public last_connexion?: Moment,
        public structure?: string,
        public actif?: boolean,
        public idUser?: number,
        public personneId?: number,
        public role?: string,
        public dateFirstConnexion?: Moment,
        public dateCreation?: Moment
    ) {}
}
