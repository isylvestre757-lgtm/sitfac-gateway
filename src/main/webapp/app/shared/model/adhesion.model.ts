import { Moment } from 'moment';
import { IPersonnePhysique } from 'app/shared/model/personne-physique.model';
import { ITitulaire } from 'app/shared/model/titulaire.model';
import { IGroupe } from 'app/shared/model/groupe.model';
import { ITypeAssure } from 'app/shared/model/type-assure.model';
import { ILienParente } from './lien-parente.model';
import { ITypeBeneficiaire } from './type-beneficiaire.model';

export interface IAdhesion {
    id?: number;
    structureId?: number;
    dateAdhesion?: Moment;
    assure?: IPersonnePhysique;
    titulaire?: ITitulaire;
    groupe?: IGroupe;
    typeAssure?: ITypeAssure;
    lienParente?: ILienParente;
    droitAdhesion?: number;
    typeBeneficiaire?: ITypeBeneficiaire;
    codeAssure?: string;
    estPayee?: boolean;
    operationFinanceExist?: boolean;
}

export class Adhesion implements IAdhesion {
    constructor(
        public id?: number,
        public structureId?: number,
        public dateAdhesion?: Moment,
        public assure?: IPersonnePhysique,
        public titulaire?: ITitulaire,
        public groupe?: IGroupe,
        public typeAssure?: ITypeAssure,
        public lienParente?: ILienParente,
        public droitAdhesion?: number,
        public typeBeneficiaire?: ITypeBeneficiaire,
        public codeAssure?: string,
        public estPayee?: boolean,
        public operationFinanceExist?: boolean
    ) {}
}
