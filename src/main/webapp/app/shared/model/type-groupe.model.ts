export interface ITypeGroupe {
    id?: number;
    code?: string;
    libelle?: string;
    droitAdhesion?: number;
}

export class TypeGroupe implements ITypeGroupe {
    constructor(public id?: number, public code?: string, public libelle?: string, public droitAdhesion?: number) {}
}
