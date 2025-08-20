import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { IPrestation } from 'app/shared/model/prestation.model';

export interface IServiceoffertPrestation {
    id?: number;
    serviceOffert?: IServiceOffert;
    prestation?: IPrestation;
}

export class ServiceoffertPrestation implements IServiceoffertPrestation {
    constructor(public id?: number, public serviceOffert?: IServiceOffert, public prestation?: IPrestation) {}
}
