export interface IEpisodeMaladie {
    id?: number;
    code?: string;
    libelle?: string;
    duree?: number;
}

export class EpisodeMaladie implements IEpisodeMaladie {
    constructor(public id?: number, public code?: string, public libelle?: string, public duree?: number) {}
}
