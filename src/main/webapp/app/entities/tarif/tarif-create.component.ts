import { OnInit, Component } from '@angular/core';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { ITarif } from 'app/shared/model/tarif.model';
import { ITEMS_PER_PAGE } from 'app/shared';
import { ActivatedRoute, Router } from '@angular/router';
import { StateStorageService } from 'app/core';
import { TarifService } from './tarif.service';
import { JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { PrestataireService } from '../prestataire';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Component({
    selector: 'jhi-tarif-create',
    templateUrl: './tarif-create.component.html'
})
export class TarifCreateComponent implements OnInit {
    prestataire: IPrestataire;
    prestataireId: number;
    typePrestataireId: number;

    tarifs: any;
    tarif: ITarif;
    tarifPrestataire: ITarif[];

    routeData: any;
    links: any;
    totalItems: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;

    allItemsSelected: boolean = false;

    isSaving: boolean;

    tarifPresta: ITarif;
    tarifPrestas: ITarif[];

    tarifPrestaAjoutes: ITarif[];

    nbre: number;

    constructor(
        protected tarifService: TarifService,
        protected prestataireService: PrestataireService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected stateStorageService: StateStorageService
    ) {
        this.itemsPerPage = ITEMS_PER_PAGE;
        this.routeData = this.activatedRoute.data.subscribe(data => {
            this.page = data.pagingParams.page;
            this.previousPage = data.pagingParams.page;
            this.reverse = data.pagingParams.ascending;
            this.predicate = data.pagingParams.predicate;
        });

        this.tarifPrestaAjoutes = [];
    }

    ngOnInit() {
        this.loadPrestataire();
    }

    previousState() {
        window.history.back();
    }

    loadPrestataire() {
        this.prestataireService.queryPrestatairesByStructure(this.stateStorageService.getUserInfos().idStructure).subscribe(
            (res: HttpResponse<IPrestataire>) => {
                this.prestataire = res.body;
                this.prestataireId = this.prestataire.id;
                this.typePrestataireId = this.prestataire.typePrestataire.id;
                this.loadTarifByTypePrestataire();
                // console.log('typePrestataireId ', this.tarifPrestataire);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    tarifIsExist(tarifs: any, tarifPrestataire: ITarif[]) {
        for (let ta of tarifs) {
            ta.isChecked = false;
            for (let taPresta of tarifPrestataire) {
                if (ta.id === taPresta.tarif.id) {
                    console.log('tarif admin', ta);
                    console.log('tarifPrestataire ', taPresta);
                    ta.isChecked = true;
                    ta.isPresent = true;
                    break;
                }
            }
        }
    }

    loadTarifByTypePrestataire() {
        this.tarifService
            .queryByTypePrestataire(this.typePrestataireId, {
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<ITarif[]>) => this.paginateTarifs(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    // loadTarifPrestataire(prestataireId){
    //     this.tarifService
    //     .queryByPrestataire(prestataireId)
    //     .subscribe(
    //         (res: HttpResponse<ITarif[]>) => {
    //             this.tarifPrestataire = res.body;
    //         },
    //         (res: HttpErrorResponse) => this.onError(res.message)
    //     );
    // }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginateTarifs(data: ITarif[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.tarifs = data;

        if (this.tarifs.length > 0) {
            this.tarifService.queryByPrestataire(this.prestataireId).subscribe(
                (res: HttpResponse<ITarif[]>) => {
                    this.tarifPrestataire = res.body;
                    this.tarifIsExist(this.tarifs, res.body);
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        }
    }

    loadPage(page: number) {
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transition();
        }
    }

    transition() {
        this.router.navigate(['/tarif/new'], {
            queryParams: {
                page: this.page,
                size: this.itemsPerPage,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        });
        this.loadTarifByTypePrestataire();
    }

    clear() {
        this.page = 0;
        this.router.navigate([
            '/tarif/new',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadTarifByTypePrestataire();
    }

    trackId(index: number, item: ITarif) {
        return item.id;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    save(event, tarif) {
        // console.log(tarif);
        if (tarif.isChecked) {
            if (tarif.tarifMin <= tarif.tarifMax) {
                this.tarifPresta = {
                    id: null,
                    tarifMin: tarif.tarifMin,
                    tarifMax: tarif.tarifMax,
                    estFixe: tarif.estFixe,
                    estUnitaire: tarif.estUnitaire,
                    userInsertId: this.stateStorageService.getUserInfos().id,
                    userUpdateId: null,
                    dateInsert: null,
                    dateLasteUpdate: null,
                    prestataire: this.prestataire,
                    prestation: tarif.prestation,
                    typePrestataire: tarif.typePrestataire,
                    tarif: tarif
                };
                console.log('++++', this.tarifPresta);
                this.tarifPrestaAjoutes.push(this.tarifPresta);
            } else {
                this.jhiAlertService.error('le tarif Min doit être inférieur au tarifMax');
            }
        }
    }

    enregistrer() {
        // console.log(this.tarifPrestaAjoutes);

        if (this.tarifPrestaAjoutes.length > 0) {
            this.isSaving = true;
            this.tarifPrestaAjoutes.forEach(element => {
                console.log(element);
                this.subscribeToSaveResponse(this.tarifService.create(element));
            });
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITarif>>) {
        result.subscribe((res: HttpResponse<ITarif>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        // this.tarifPrestas.push(this.tarifPresta);
        for (let i = 0; i < this.tarifs.length; i++) {
            if (this.tarifPresta.id === this.tarifs[i].id) {
                this.tarifs[i].isChecked = true;
                return;
            }
        }
        this.jhiAlertService.info('Tarifs ajoutés avec succès ');
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    // selectAll(event) {
    //     this.isSaving = true;
    //     this.nbre = this.tarifs.length;
    //     if (event.target.checked === true) {
    //         console.log(event.target.checked);
    //         for (const tarif of this.tarifs) {
    //             if (!tarif.isChecked) {
    //                 this.tarifPresta = {
    //                     id: null,
    //                     tarifMin: tarif.tarifMin,
    //                     tarifMax: tarif.tarifMax,
    //                     estFixe: tarif.estFixe,
    //                     estUnitaire: tarif.estUnitaire,
    //                     userInsertId: this.stateStorageService.getUserInfos().id,
    //                     userUpdateId: null,
    //                     dateInsert: null,
    //                     dateLasteUpdate: null,
    //                     prestataire: this.prestataire,
    //                     prestation: tarif.prestation
    //                 };

    //                 if (this.tarifPresta.tarifMin <= this.tarifPresta.tarifMax) {
    //                     this.subscribeToSaveAllResponse(this.tarifService.create(this.tarifPresta));
    //                 } else {
    //                     this.jhiAlertService.error('le tarif Min doit être inferieur ou égale au tarif Max');
    //                 }
    //             } else {
    //                 this.isSaving = true;
    //             }
    //             tarif.isChecked = true;
    //         }
    //     }
    // }

    // protected subscribeToSaveAllResponse(result: Observable<HttpResponse<ITarif>>) {
    //     result.subscribe((res: HttpResponse<ITarif>) => this.onSaveAllSuccess(), (res: HttpErrorResponse) => this.onSaveAllError());
    // }

    // protected onSaveAllSuccess() {
    //     this.nbre--;
    //     if (this.nbre === 0) {
    //         for (let i = 0; i < this.tarifs.length; i++) {
    //             this.tarifs[i].isChecked = true;
    //         }
    //         this.isSaving = false;
    //     }
    // }

    // protected onSaveAllError() {
    //     this.nbre--;
    //     if (this.nbre === 0) {
    //         for (let i = 0; i < this.tarifs.length; i++) {
    //             this.tarifs[i].isChecked = true;
    //         }
    //         this.isSaving = false;
    //     }
    // }
}
