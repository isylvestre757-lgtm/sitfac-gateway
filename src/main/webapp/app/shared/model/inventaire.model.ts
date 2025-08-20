import { Moment } from 'moment';
import { IProduit } from 'app/shared/model/produit.model';

export interface IInventaire {
    id?: number;
    prestataireId?: number;
    dateEnregistrement?: Moment;
    description?: string;
    nombre?: number;
    referenceDebut?: string;
    referenceFin?: string;
    produit?: IProduit;
    userInsertId?: number;
}

export class Inventaire implements IInventaire {
    constructor(
        public id?: number,
        public prestataireId?: number,
        public dateEnregistrement?: Moment,
        public description?: string,
        public nombre?: number,
        public referenceDebut?: string,
        public referenceFin?: string,
        public produit?: IProduit,
        public userInsertId?: number
    ) {}
}
