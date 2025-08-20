import { ITypeGroupe } from 'app/shared/model/type-groupe.model';

export interface IGroupe {
    id?: number;
    denomination?: string;
    description?: string;
    typeGroupe?: ITypeGroupe;
}

export class Groupe implements IGroupe {
    constructor(public id?: number, public denomination?: string, public description?: string, public typeGroupe?: ITypeGroupe) {}
}
