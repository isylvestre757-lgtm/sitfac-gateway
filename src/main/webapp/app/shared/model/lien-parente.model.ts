export interface ILienParente {
    id?: number;
    code?: string;
    libelle?: string;
}

export class LienParente implements ILienParente {
    constructor(public id?: number, public code?: string, public libelle?: string) {}
}
