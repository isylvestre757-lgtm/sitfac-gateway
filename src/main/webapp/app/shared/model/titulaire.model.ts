import { IPersonnePhysique } from 'app/shared/model/personne-physique.model';

export interface ITitulaire {
    id?: number;
    souscripteur?: IPersonnePhysique;
    est_employe?: boolean;
}

export class Titulaire implements ITitulaire {
    constructor(public id?: number, public souscripteur?: IPersonnePhysique, public est_employe?: boolean) {}
}
