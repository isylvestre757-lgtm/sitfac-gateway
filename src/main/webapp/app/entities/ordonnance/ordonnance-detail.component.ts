import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { filter, map } from 'rxjs/operators';
import { IOrdonnance } from 'app/shared/model/ordonnance.model';
import { IInfosOrdonnanceWithAssureAndDetails } from 'app/shared/model/infos-ordonnance-with-assure-and-details.model';
import { JhiAlertService, JhiParseLinks } from 'ng-jhipster';
import { StateStorageService } from 'app/core';
import { OrdonnanceService } from '.';
import { IOrdonnanceTraitement } from 'app/shared/model/ordonnance-traitement.model';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { ITEMS_PER_PAGE } from 'app/shared';
import { IMedicament, Medicament } from 'app/shared/model/medicament.model';
import { IPrestation } from 'app/shared/model/prestation.model';

@Component({
    selector: 'jhi-ordonnance-detail',
    templateUrl: './ordonnance-detail.component.html',
    styleUrls: ['./ordonnance.scss']
})
export class OrdonnanceDetailComponent implements OnInit {
    ordonnance: IOrdonnance;
    ordonnanceDetails: IInfosOrdonnanceWithAssureAndDetails;
    ordonnancesTraitement: IOrdonnanceTraitement[];
    routeData: any;
    links: any;
    totalItems: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;
    queryCount: any;

    constructor(
        protected activatedRoute: ActivatedRoute,
        protected ordonnanceService: OrdonnanceService,
        protected jhiAlertService: JhiAlertService,
        protected parseLinks: JhiParseLinks,
        private stateStorageService: StateStorageService
    ) {
        this.itemsPerPage = ITEMS_PER_PAGE;
        this.routeData = this.activatedRoute.data.subscribe(data => {
            this.page = data.pagingParams.page;
            this.previousPage = data.pagingParams.page;
            this.reverse = data.pagingParams.ascending;
            this.predicate = data.pagingParams.predicate;
        });
    }

    ngOnInit() {
        this.page = 1;
        this.activatedRoute.data.subscribe(({ ordonnanceDetails }) => {
            console.log(ordonnanceDetails);
            this.ordonnanceDetails = ordonnanceDetails;
            if (this.ordonnanceDetails != null) {
                if (this.ordonnanceDetails.ordonnance.natureOrdonnance === 'PRESTATION') {
                    for (const pres of this.ordonnanceDetails.prestations) {
                        if (pres.prestation === null) {
                            this.ordonnanceService
                                .findPrestationById(pres.prestationId)
                                .pipe(
                                    filter((mayBeOk: HttpResponse<IPrestation>) => mayBeOk.ok),
                                    map((response: HttpResponse<IPrestation>) => response.body)
                                )
                                .subscribe(
                                    (res: IPrestation) => {
                                        if (res !== null) {
                                            pres.prestation = res;
                                        }
                                    },
                                    (res: any) => this.onError(res.error.message)
                                );
                        }
                    }
                } else if (this.ordonnanceDetails.ordonnance.natureOrdonnance === 'MEDICAMENT') {
                    for (const med of this.ordonnanceDetails.medicaments) {
                        if (med.medicament === null) {
                            this.ordonnanceService
                                .findMedicamentById(med.medicamentId)
                                .pipe(
                                    filter((mayBeOk: HttpResponse<IMedicament>) => mayBeOk.ok),
                                    map((response: HttpResponse<IMedicament>) => response.body)
                                )
                                .subscribe(
                                    (res: IMedicament) => {
                                        if (res !== null) {
                                            med.medicament = res;
                                        }
                                    },
                                    (res: any) => this.onError(res.error.message)
                                );
                        }
                    }
                }

                this.ordonnanceService
                    .findOrdonnancesTraitementByOrdonnanceId({
                        ordonnanceId: this.ordonnanceDetails.ordonnance.id,
                        page: this.page - 1,
                        size: 10
                        // sort: this.sort()
                    })
                    .subscribe(
                        (res: HttpResponse<IOrdonnanceTraitement[]>) => this.paginateOrdonnancesTraitement(res.body, res.headers),
                        (res: HttpErrorResponse) => this.onError(res.message)
                    );
            }
        });
    }

    previousState() {
        window.history.back();
    }

    protected paginateOrdonnancesTraitement(data: IOrdonnanceTraitement[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.queryCount = this.totalItems;
        this.ordonnancesTraitement = data;

        if (this.ordonnanceDetails.ordonnance.natureOrdonnance === 'PRESTATION') {
            for (const ordtp of this.ordonnancesTraitement) {
                for (const pc of this.ordonnanceDetails.prestations) {
                    if (pc.prestationId == ordtp.prestationMedicamentId) {
                        ordtp.prestationMedicament = pc.prestation.libelle;
                        break;
                    }
                }
            }
        } else if (this.ordonnanceDetails.ordonnance.natureOrdonnance === 'MEDICAMENT') {
            for (const ordtm of this.ordonnancesTraitement) {
                for (const mc of this.ordonnanceDetails.medicaments) {
                    if (mc.medicamentId == ordtm.prestationMedicamentId) {
                        ordtm.prestationMedicament = mc.medicament.nomCommercial;
                        break;
                    }
                }
            }
        }
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}
