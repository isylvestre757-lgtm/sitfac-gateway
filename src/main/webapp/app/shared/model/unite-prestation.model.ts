export interface IUnitePrestation {
    id?: number;
    code?: string;
    libelle?: string;
}

export class UnitePrestation implements IUnitePrestation {
    constructor(public id?: number, public code?: string, public libelle?: string) {}
}
