import { IFactureGlobale } from './facture-globale.model';
import { IFactureIndividuel } from './facture-individuel.model';

export interface IFactureGlobaleFactureIndivs {
    factureGlobale?: IFactureGlobale;
    listFactureIndividuels?: IFactureIndividuel[];
}

export class FactureGlobaleFactureIndivs implements IFactureGlobaleFactureIndivs {
    constructor(public factureGlobale?: IFactureGlobale, public listFactureIndividuels?: IFactureIndividuel[]) {}
}
