import { Moment } from 'moment';
import { IProduit } from 'app/shared/model/produit.model';

export interface IStock {
    id?: number;
    dateDerniereModif?: Moment;
    quantite?: number;
    dateEnregistrement?: Moment;
    userInsert?: number;
    userUpdate?: number;
    structureId?: number;
    produit?: IProduit;
}

export class Stock implements IStock {
    constructor(
        public id?: number,
        public dateDerniereModif?: Moment,
        public quantite?: number,
        public dateEnregistrement?: Moment,
        public userInsert?: number,
        public userUpdate?: number,
        public structureId?: number,
        public produit?: IProduit
    ) {}
}
