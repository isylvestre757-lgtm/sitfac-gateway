import { ITarif } from 'app/shared/model/tarif.model';
import { IPrestation } from 'app/shared/model/prestation.model';

export interface ITarifPrestation {
    id?: number;
    tarif?: ITarif;
    prestation?: IPrestation;
}

export class TarifPrestation implements ITarifPrestation {
    constructor(public id?: number, public tarif?: ITarif, public prestation?: IPrestation) {}
}
