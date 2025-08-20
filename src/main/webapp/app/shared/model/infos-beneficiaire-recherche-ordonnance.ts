export interface IInfosBeneficiaireRechercheOrdonnance {
    idAssure?: number;
    codeAssure?: string;
    immatriculation?: string;
    prenom?: string;
    nom?: string;
    typePiece?: string;
    piece?: string;
    telephone?: string;
}

export class InfosBeneficiaireRechercheOrdonnance implements IInfosBeneficiaireRechercheOrdonnance {
    constructor(
        public idAssure?: number,
        public codeAssure?: string,
        public immatriculation?: string,
        public prenom?: string,
        public nom?: string,
        public typePiece?: string,
        public piece?: string,
        public telephone?: string
    ) {}
}
