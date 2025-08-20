import { IConvention } from 'app/shared/model/convention.model';
import { IPaquetSoinsServiceOffert } from './paquet-soins-service-offert.model';

export interface IServiceConvention {
    id?: number;
    convention?: IConvention;
    paquetSoinsServiceOffert?: IPaquetSoinsServiceOffert;
}

export class ServiceConvention implements IServiceConvention {
    constructor(
        public id?: number,
        public convention?: IConvention,
        public paquetSopaquetSoinsServiceOffertinsServiveOffert?: IPaquetSoinsServiceOffert
    ) {}
}
