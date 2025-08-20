export interface IInfosBeneficiaireRechercheFactureIndiv {
    id?: number;
    codeAssure?: string;
    prenom?: string;
    nom?: string;
}

export class InfosAssureRechercheFactureIndiv implements IInfosBeneficiaireRechercheFactureIndiv {
    constructor(public id?: number, public codeAssure?: string, public prenom?: string, public nom?: string) {}
}
