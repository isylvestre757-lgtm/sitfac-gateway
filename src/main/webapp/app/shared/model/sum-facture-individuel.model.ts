import { IStructure } from './structure.model';

export interface ISumFactureIndividuel {
    prestataireId?: number;
    assureurId?: number;
    assureur?: IStructure;
    prestataire?: IStructure;
    montantTotal?: number;
}

export class SumFactureIndividuel implements ISumFactureIndividuel {
    constructor(
        public prestataireId?: number,
        public assureurId?: number,
        public assureur?: IStructure,
        public prestataire?: IStructure,
        public montantTotal?: number
    ) {}
}
