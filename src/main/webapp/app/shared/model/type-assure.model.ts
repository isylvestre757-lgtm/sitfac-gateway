export interface ITypeAssure {
    id?: number;
    code?: string;
    libelle?: string;
    codeTypeStructure?: string;
}

export class TypeAssure implements ITypeAssure {
    constructor(public id?: number, public code?: string, public libelle?: string, public codeTypeStructure?: string) {}
}
