import { IInfosTarifPrestaStructure } from './infos-prestation-structure.model';
import { ITarifPrestaStructure } from './tarif-presta-structure.model';

export interface IInfosPrestation {
    id?: number;
    structureId?: number;
    userInsertId?: number;
    userUpdateId?: number;
    prestationsChoisis?: ITarifPrestaStructure[];
    infosTarifPrestaStructure?: IInfosTarifPrestaStructure[];
}

export class InfosPrestation implements IInfosPrestation {
    constructor(
        public id?: number,
        public structureId?: number,
        public userInsertId?: number,
        public userUpdateId?: number,
        public prestationsChoisis?: ITarifPrestaStructure[],
        public infosTarifPrestaStructure?: IInfosTarifPrestaStructure[]
    ) {}
}
