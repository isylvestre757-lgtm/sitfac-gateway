import { IPrestation } from './prestation.model';
import { IStructure } from './structure.model';

export interface ITarifPrestaStructure {
    structure?: IStructure;
    isChecked?: Boolean;
    id?: number;
    montant?: number;
    prestation_id?: number;
    libelle?: string;
    code?: string;
}

export class TarifPrestaStructure implements ITarifPrestaStructure {
    constructor(
        public structure?: IStructure,
        public isChecked?: Boolean,
        public id?: number,
        public montant?: number,
        public prestation_id?: number,
        public libelle?: string,
        public code?: string
    ) {}
}
