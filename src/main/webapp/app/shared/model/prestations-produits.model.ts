import { IPrestation } from './prestation.model';
import { IPrestationProduitStock } from './prestation-produit-stock.model';
import { ITarif } from './tarif.model';

export interface IPrestationsProduits {
    prestations?: IPrestation[];
    produits?: IPrestationProduitStock[];
    tarifs?: ITarif[];
}

export class PrestationsProduits implements IPrestationsProduits {
    constructor(public prestations?: IPrestation[], public produits?: IPrestationProduitStock[]) {}
}
