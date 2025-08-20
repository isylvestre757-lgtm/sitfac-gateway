import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IPathologie } from 'app/shared/model/pathologie.model';

export interface IFactureindividuellePathologie {
    id?: number;
    factureIndividuel?: IFactureIndividuel;
    pathologie?: IPathologie;
}

export class FactureindividuellePathologie implements IFactureindividuellePathologie {
    constructor(public id?: number, public factureIndividuel?: IFactureIndividuel, public pathologie?: IPathologie) {}
}
