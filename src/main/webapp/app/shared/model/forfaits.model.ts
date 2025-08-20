import { IForfait } from './forfait.model';

export interface IForfaits {
    forfaits?: IForfait[];
}

export class Forfaits implements IForfaits {
    constructor(public forfaits?: IForfait[]) {}
}
