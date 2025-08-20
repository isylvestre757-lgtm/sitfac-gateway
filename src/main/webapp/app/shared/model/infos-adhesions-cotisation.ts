import { IServicesByTypeBeneficiaire } from './services-by-type-beneficiaire.model';
import { IServiceoffertPrestation } from './serviceoffert-prestation.model';
import { IServiceoffertMedicament } from './serviceoffert-medicament.model';
import { Moment } from 'moment';

export interface IInfosAdhesionsCotisation {
    idAssure?: number;
    typeBeneficiaireId?: number;
    typeBeneficiaire?: string;
    structureId?: number;
    dateFinCotisation?: Moment;
    structureAffiliationId?: number;
    structureAffiliation?: string;
    typeStructureAffiliation?: string;
    conventionId?: number;
    convention?: string;
    dateFinConvention?: Moment;
    pstbsDTO?: IServicesByTypeBeneficiaire[];
    sops?: IServiceoffertPrestation[];
    soms?: IServiceoffertMedicament[];
    codeAssure?: string;
}

export class InfosAdhesionsCotisation implements IInfosAdhesionsCotisation {
    constructor(
        public idAssure?: number,
        public typeBeneficiaireId?: number,
        public typeBeneficiaire?: string,
        public structureId?: number,
        public dateFinCotisation?: Moment,
        public structureAffiliationId?: number,
        public structureAffiliation?: string,
        public typeStructureAffiliation?: string,
        public conventionId?: number,
        public convention?: string,
        public dateFinConvention?: Moment,
        public pstbsDTO?: IServicesByTypeBeneficiaire[],
        public sops?: IServiceoffertPrestation[],
        public soms?: IServiceoffertMedicament[],
        public codeAssure?: string
    ) {}
}
