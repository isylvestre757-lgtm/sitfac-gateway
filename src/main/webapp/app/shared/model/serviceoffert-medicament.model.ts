import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { IMedicament } from 'app/shared/model/medicament.model';

export interface IServiceoffertMedicament {
    id?: number;
    serviceOffert?: IServiceOffert;
    medicament?: IMedicament;
}

export class ServiceoffertMedicament implements IServiceoffertMedicament {
    constructor(public id?: number, public serviceOffert?: IServiceOffert, public medicament?: IMedicament) {}
}
