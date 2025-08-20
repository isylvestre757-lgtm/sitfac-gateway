import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';
import { IPrestation } from 'app/shared/model/prestation.model';

export interface IUniteprestationPrestation {
    id?: number;
    unitePrestation?: IUnitePrestation;
    prestation?: IPrestation;
}

export class UniteprestationPrestation implements IUniteprestationPrestation {
    constructor(public id?: number, public unitePrestation?: IUnitePrestation, public prestation?: IPrestation) {}
}
