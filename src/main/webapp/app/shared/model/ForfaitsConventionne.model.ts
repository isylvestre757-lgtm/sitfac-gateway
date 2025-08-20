import { IForfait } from './forfait.model';

export interface IForfaitsConventionne {
    id?: number;
    forfait?: IForfait;
}

export class ForfaitsConventionne implements IForfaitsConventionne {
    constructor(public id?: number, public forfait?: IForfait) {}
}
