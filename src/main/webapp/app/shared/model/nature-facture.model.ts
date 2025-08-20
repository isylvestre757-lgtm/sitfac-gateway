export interface INatureFacture {
    id?: number;
    code?: string;
    libelle?: string;
}

export class NatureFacture implements INatureFacture {
    constructor(public id?: number, public code?: string, public libelle?: string) {}
}
