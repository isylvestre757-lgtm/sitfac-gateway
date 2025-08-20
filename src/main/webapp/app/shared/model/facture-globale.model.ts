import { Moment } from 'moment';
import { ITypeBeneficiaire } from './type-beneficiaire.model';
import { IPrestataire } from './prestataire.model';
import { IMutuelle } from './mutuelle.model';
import { IFactureIndividuel } from './facture-individuel.model';

export interface IFactureGlobale {
    id?: number;
    code?: string;
    numero?: string;
    insertDate?: Moment;
    updateDate?: Moment;
    insertUserId?: number;
    updateUserId?: number;
    version?: number;
    etat?: string;
    dateEmission?: Moment;
    dateReception?: Moment;
    montant?: number;
    dateDebut?: Moment;
    dateFin?: Moment;
    prestataireId?: number;
    prestataire?: IPrestataire;
    assureur?: IMutuelle;
    assureurId?: number;
    regionId?: number;
    departementId?: number;
    nbrFacturesIndiv?: number;
    description?: string;
    nbrPatient?: number;
    tiersPayant?: number;
    ticketModerateur?: number;
    typeBeneficiaireId?: number;
    typeBeneficiaire?: ITypeBeneficiaire;
    listFacturesIndivs?: IFactureIndividuel[];
    codeDistrict?: string;
    idUserInterventionDistrict?: number;
    idUserEnvoiDistrict?: number;
    typeStructure?: string;
    typeStructureId?: number;
    codeTypeStructure?: string;
    codeStructure?: string;
    estGratuit?: boolean;
}

export class FactureGlobale implements IFactureGlobale {
    constructor(
        public id?: number,
        public code?: string,
        public numero?: string,
        public insertDate?: Moment,
        public updateDate?: Moment,
        public insertUserId?: number,
        public updateUserId?: number,
        public version?: number,
        public etat?: string,
        public dateEmission?: Moment,
        public dateReception?: Moment,
        public montant?: number,
        public dateDebut?: Moment,
        public dateFin?: Moment,
        public prestataireId?: number,
        public assureurId?: number,
        public regionId?: number,
        public departementId?: number,
        public prestataire?: IPrestataire,
        public assureur?: IMutuelle,
        public nbrFacturesIndiv?: number,
        public description?: string,
        public nbrPatient?: number,
        public tiersPayant?: number,
        public ticketModerateur?: number,
        public typeBeneficiaireId?: number,
        public typeBeneficiaire?: ITypeBeneficiaire,
        public listFacturesIndivs?: IFactureIndividuel[],
        public codeDistrict?: string,
        public idUserInterventionDistrict?: number,
        public codeTypeStructure?: string,
        public idUserEnvoiDistrict?: number,
        public estGratuit?: boolean
    ) {}
}
