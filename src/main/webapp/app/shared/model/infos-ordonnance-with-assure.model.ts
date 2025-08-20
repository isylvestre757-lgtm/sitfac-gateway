import { IOrdonnance } from './ordonnance.model';
import { IInfosAssureRechercheOrdonnance } from './infos-assure-recherche-ordonnance';

export interface IInfosOrdonnanceWithAssure {
    ordonnance?: IOrdonnance;
    infosAssure?: IInfosAssureRechercheOrdonnance;
}

export class InfosOrdonnanceWithAssure implements IInfosOrdonnanceWithAssure {
    constructor(public ordonnance?: IOrdonnance, public infosAssure?: IInfosAssureRechercheOrdonnance) {}
}
