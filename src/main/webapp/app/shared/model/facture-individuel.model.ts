import { Moment } from 'moment';
import { Adhesion } from './adhesion.model';
import { Mutuelle } from './mutuelle.model';
import { IPersonnePhysique } from './personne-physique.model';
import { IServices } from './sitfac/services.model';
import { IPrestataireSoins } from './sitfac/prestataire-soins.model';

export const enum NatureFacture {
    MEDICAMENT = 'MEDICAMENT',
    PRESTATION = 'PRESTATION'
}

export interface IFactureIndividuel {
    id?: number;
    numero?: string;
    insertDate?: Moment;
    updateDate?: Moment;
    insertUserId?: number;
    updateUserId?: number;
    version?: number;
    etat?: string;
    modeIdentification?: string;
    typePiece?: string;
    nimeroPiece?: string;
    dateEmission?: Moment;
    dateReception?: Moment;
    montant?: number;
    personnePhysiqueId?: number;
    personnePhysique?: IPersonnePhysique;
    prestataireId?: number;
    pointPrestationId?: number;
    assureurId?: number;
    assureur?: Mutuelle;
    serviceId?: number;
    accompagnantNom?: string;
    accompagnantPrenom?: string;
    accompagnantCni?: string;
    accompagnantRelation?: string;
    accompagnantTel?: string;
    serviceTraitant?: string;
    medecinTraitant?: string;
    ticketModerateur?: number;
    tiersPayant?: number;
    natureFacture?: string;
    prestationsChoisies?: [];
    adhesion?: Adhesion;
    typeBeneficiaireId?: number;
    catTypeBeneficiaireId?: number;
    datePrestation?: Moment;
    services?: IServices;
    prestataireSoins?: IPrestataireSoins;
    provenance?: string;
    typeFacturation?: string;
    isCorrected?: Boolean;
    numeroOrdrePatient?: string;
    estGratuit?: boolean;
    idRegion?: number;
    idTypeStructure?: number;
}

export class FactureIndividuel implements IFactureIndividuel {
    constructor(
        public id?: number,
        public numero?: string,
        public insertDate?: Moment,
        public updateDate?: Moment,
        public insertUserId?: number,
        public updateUserId?: number,
        public version?: number,
        public etat?: string,
        public modeIdentification?: string,
        public typePiece?: string,
        public nimeroPiece?: string,
        public dateEmission?: Moment,
        public dateReception?: Moment,
        public montant?: number,
        public personnePhysiqueId?: number,
        public personnePhysique?: IPersonnePhysique,
        public prestataireId?: number,
        public pointPrestationId?: number,
        public assureurId?: number,
        public assureur?: Mutuelle,
        public serviceId?: number,
        public accompagnantNom?: string,
        public accompagnantPrenom?: string,
        public accompagnantCni?: string,
        public accompagnantRelation?: string,
        public accompagnantTel?: string,
        public serviceTraitant?: string,
        public medecinTraitant?: string,
        public ticketModerateur?: number,
        public tiersPayant?: number,
        public catTypeBeneficiaireId?: number,
        public natureFacture?: NatureFacture,
        public adhesion?: Adhesion,
        public typeBeneficiaireId?: number,
        public services?: IServices,
        public prestataireSoins?: IPrestataireSoins,
        public provenance?: string,
        public typeFacturation?: string,
        public isCorrected?: Boolean,
        public numeroOrdrePatient?: string,
        public estGratuit?: boolean,
        public regionId?: number,
        public typePrestataireId?: number
    ) {}
}
