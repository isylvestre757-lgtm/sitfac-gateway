import { ITypeStructure } from 'app/shared/model/type-structure.model';

export interface IStructure {
    id?: number;
    code?: string;
    libelle?: string;
    adresse?: string;
    telephone?: string;
    email?: string;
    type?: ITypeStructure;
    typeStructureGererCode?: string;
}

export class Structure implements IStructure {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public adresse?: string,
        public telephone?: string,
        public email?: string,
        public type?: ITypeStructure,
        public typeStructureGererCode?: string
    ) {}
}
