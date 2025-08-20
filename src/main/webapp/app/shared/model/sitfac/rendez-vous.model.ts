import { Moment } from 'moment';

export interface IRendezVous {
    id?: number;
    code?: string;
    specialityCode?: string;
    serviceCode?: string;
    recipientCode?: string;
    insuredCode?: string;
    beneficiaireCode?: string;
    preferredDay?: Moment;
    preferredMoment?: string;
    startTime?: string;
    finishTime?: string;
    status?: number;
}

export class RendezVous implements IRendezVous {
    constructor(
        public id?: number,
        public code?: string,
        public specialityCode?: string,
        public serviceCode?: string,
        public recipientCode?: string,
        public insuredCode?: string,
        public beneficiaireCode?: string,
        public preferredDay?: Moment,
        public preferredMoment?: string,
        public startTime?: string,
        public finishTime?: string,
        public status?: number
    ) {}
}
