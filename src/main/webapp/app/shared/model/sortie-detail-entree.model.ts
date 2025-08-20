import { Moment } from 'moment';
import { IProduit } from 'app/shared/model/produit.model';
import { IDetailEntree } from 'app/shared/model/detail-entree.model';
import { ISortie } from './sortie.model';

export interface ISortieDetailEntree {
    sortieDTO?: ISortie;
    detailEntreeDTO?: IDetailEntree[];
}

export class SortieDetailEntree implements ISortieDetailEntree {
    constructor(public sortieDTO?: ISortie, public detailEntreeDTO?: IDetailEntree[]) {}
}
