export interface IPrestation {
    id?: number;
    code?: string;
    libelle?: string;
    tarifMax?: number;
    tarifMin?: number;
    estFixe?: boolean;
    estUnitaire?: boolean;
    isChecked?: Boolean;
    idTarif?: number;
}

export class Prestation implements IPrestation {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public tarifMax?: number,
        public tarifMin?: number,
        public estFixe?: boolean,
        public estUnitaire?: boolean,
        public isChecked?: Boolean,
        public idTarif?: number
    ) {}
}
