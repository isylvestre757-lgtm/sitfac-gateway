import { IPrestation } from './prestation.model';
import { IStructure } from './structure.model';

export interface IInfosTarifPrestaStructure {
    id?: number;
    isChecked?: Boolean;
    libelle?: string;
    structure?: IStructure | null;
    prestationId?: number;
    prestationsChoisis?: IPrestation[];
    prestation?: IPrestation;
    montant?: number;
}

export class InfostarifPrestaStructure implements IInfosTarifPrestaStructure {
    constructor(
        public id?: number,
        public isChecked?: Boolean,
        public libelle?: string,
        public structure?: IStructure | null,
        public prestationId?: number,
        public prestation?: IPrestation,
        public prestationsChoisis?: IPrestation[],
        public montant?: number
    ) {}
}
