import { ICategorieTB } from './categorie-tb.model';
import { IPaquetSoins } from './paquet-soins.model';

export interface ITypeBeneficiaire {
    id?: number;
    code?: string;
    libelle?: string;
    structureId?: number;
    typeStructureId?: number;
    tauxCotisation?: number;
    partBeneficiaire?: number;
    partGeneral?: number;
    partEtat?: number;
    estGratuit?: boolean;
    droitAdhesion?: number;
    partSubventionAdhesion?: number;
    paquetSoin?: IPaquetSoins;
    categorieTB?: ICategorieTB;
    ticketModerateur?: number;
}

export class TypeBeneficiaire implements ITypeBeneficiaire {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public structureId?: number,
        public typeStructureId?: number,
        public tauxCotisation?: number,
        public partBeneficiaire?: number,
        public partGeneral?: number,
        public estGratuit?: boolean,
        public partEtat?: number,
        public droitAdhesion?: number,
        public partSubventionAdhesion?: number,
        public paquetSoin?: IPaquetSoins,
        public categorieTB?: ICategorieTB,
        public ticketModerateur?: number
    ) {}
}
