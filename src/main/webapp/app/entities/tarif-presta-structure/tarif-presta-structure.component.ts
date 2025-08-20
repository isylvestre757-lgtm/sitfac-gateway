import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Observable, Subject, Subscription } from 'rxjs';
import { debounceTime, finalize } from 'rxjs/operators';
import { ITEMS_PER_PAGE } from 'app/shared/constants/pagination.constants';
import { IPrestation } from 'app/shared/model/prestation.model';
import { IInfosPrestation, InfosPrestation } from 'app/shared/model/infos-prestation.model';
import { PrestationService } from '../prestation/prestation.service';
import { TarifPrestaStructureService } from './tarif-presta-structure.service';
import { NgbAlert, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ITarifPrestaStructure } from 'app/shared/model/tarif-presta-structure.model';
import { FormGroup, FormControl, Validators } from '@angular/forms'; // Import FormGroup and FormControl
import { IInfosTarifPrestaStructure } from 'app/shared/model/infos-prestation-structure.model';
import { AccountService, StateStorageService } from 'app/core';
import { JhiAlertService, JhiEventManager, JhiParseLinks } from 'ng-jhipster';

@Component({
    selector: 'jhi-tarif-presta-structure',
    templateUrl: './tarif-presta-structure.component.html'
})
export class TarifPrestaStructureComponent implements OnInit {
    typeMessage?: string;
    _success = new Subject<string>();
    libelleStructure: string;
    staticAlertClosed = false;
    successMessage = '';

    @ViewChild('staticAlert') staticAlert?: NgbAlert;
    @ViewChild('selfClosingAlert') selfClosingAlert?: NgbAlert;

    isSaving = false;

    // filteredPrestas!: IInfosPrestation;
    filteredPrestas?: IInfosPrestation;
    originalPrestationList: ITarifPrestaStructure[] = [];
    libelle?: string;
    title!: string;
    isLoading = false;
    totalItems = 0;
    itemsPerPage = ITEMS_PER_PAGE;
    page?: number;
    predicate!: string;
    ascending!: boolean;
    ngbPaginationPage = 1;

    error: any;
    success: any;
    eventSubscriber!: Subscription;
    routeData: any;
    links: any;

    previousPage: any;
    reverse: any;
    allItemsSelected = false;
    nbreService!: string;
    firstPagin = 0;
    typeStructureId!: any;
    structureId!: any;
    listMontantdejaChois?: ITarifPrestaStructure[];
    // Les données filtrées basées sur la saisie de l'utilisateur

    // Remplacez l'utilisation de FormBuilder par une création manuelle de FormGroup
    editForm = new FormGroup({
        id: new FormControl(null),
        dateInsert: new FormControl(null),
        userId: new FormControl(null),
        structureId: new FormControl(null)
    });

    constructor(
        protected infosTarifPrestationService: TarifPrestaStructureService,
        private stateStorageService: StateStorageService,
        protected activatedRoute: ActivatedRoute,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected eventManager: JhiEventManager,
        protected router: Router
    ) {
        this.itemsPerPage = ITEMS_PER_PAGE;
        this.routeData = this.activatedRoute.data.subscribe(data => {
            this.page = data.pagingParams.page;
            this.previousPage = data.pagingParams.page;
            this.reverse = data.pagingParams.ascending;
            this.predicate = data.pagingParams.predicate;
        });
    }

    initMessage(): void {
        this._success.subscribe(message => (this.successMessage = message));
        this._success.pipe(debounceTime(5000)).subscribe(() => {
            if (this.selfClosingAlert) {
                this.selfClosingAlert.closeHandler();
            }
        });
    }

    public afficheMessage(msg: string, typeMessage?: string): void {
        console.log('mess', msg);
        this.typeMessage = typeMessage;
        this._success.next(msg);
    }

    validationPrestationChoisis(): boolean {
        if (this.filteredPrestas.prestationsChoisis !== undefined) {
            for (const serv of this.filteredPrestas.prestationsChoisis) {
                if (serv.montant === undefined || serv.montant < 0 || serv.montant === null || !Number.isInteger(Number(serv.montant))) {
                    this.afficheMessage('Vous devez donner les montants pour tous les prestations cochées.', 'danger');
                    return false;
                }
            }
        }

        return true;
    }

    getAllPrestation(): void {
        this.infosTarifPrestationService.queryAllPrestation().subscribe(
            (res: HttpResponse<ITarifPrestaStructure[]>) => {
                this.originalPrestationList = res.body!;
            },
            () => {
                error => {
                    console.error('Error fetching prestation amounts:', error);
                };
            }
        );
    }

    loadAll() {
        this.infosTarifPrestationService
            .queryPrestations({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IInfosTarifPrestaStructure[]>) => this.paginatePrestations(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    loadPage(page: number) {
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transition();
        }
    }

    transition() {
        this.router.navigate(['/tarif-presta-structure'], {
            queryParams: {
                page: this.page,
                size: this.itemsPerPage,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        });
        this.loadAll();
    }

    add(event: any, serv: any): void {
        if (event.target.checked === true) {
            serv.isChecked = true;
            if (this.filteredPrestas.prestationsChoisis !== undefined) {
                serv.prestationId = serv.id;
                this.filteredPrestas.prestationsChoisis.push(serv);
            }
        } else {
            this.allItemsSelected = false;
            if (this.filteredPrestas.prestationsChoisis !== undefined) {
                for (let i = 0; i < this.filteredPrestas.prestationsChoisis.length; i++) {
                    if (this.filteredPrestas.prestationsChoisis[i].prestation_id === serv.id) {
                        serv.isChecked = false;
                        this.filteredPrestas.prestationsChoisis.splice(i, 1);
                        break;
                    }
                }
            }
        }
    }

    ngOnInit(): void {
        this.initMessage();
        this.filteredPrestas = new InfosPrestation();
        this.filteredPrestas.infosTarifPrestaStructure = [];
        this.filteredPrestas.prestationsChoisis = [];
        this.originalPrestationList = [];
        this.typeStructureId = this.stateStorageService.getUserInfos().idTypeStructure;
        this.structureId = this.stateStorageService.getUserInfos().idStructure;
        console.log('this.structureId', this.structureId);
        this.structureId = this.stateStorageService.getUserInfos().idStructure;
        this.getAllPrestation();
        this.libelleStructure = this.stateStorageService.getUserInfos().libelleStructure;
        this.loadAll();
    }

    previousState(): void {
        window.history.back();
    }

    retour(): void {
        this.router.navigate(['/services']);
    }

    /*onPrestationChange(inputValue: any): void {
    console.log('inputValue', inputValue);
    if (inputValue) {
     
      console.log(" thi11111111", this.filteredPrestas.infosTarifPrestaStructure)
      this.filteredPrestas.infosTarifPrestaStructure.forEach(infoPresta => {
       
       this.filteredPrestas =  this.filteredPrestas.infosTarifPrestaStructure!.filter(infoPrestation =>
        infoPrestation.libelle.toLowerCase().includes(inputValue.toLowerCase())
      );
      console.log(" this.filteredPrestas ", this.filteredPrestas )

    });
    } else {
      // Réinitialiser la liste si l'entrée est vide
      this.filteredPrestas =  this.filteredPrestas.infosTarifPrestaStructure;
      console.log('dans le else', this.filteredPrestas);
    }
  }*/

    onPrestationChange(inputValue: any): void {
        if (inputValue) {
            // Filtrer les unités en fonction de la saisie
            this.filteredPrestas.infosTarifPrestaStructure = this.originalPrestationList.filter(prestation =>
                prestation.libelle!.toLowerCase().includes(inputValue.toLowerCase())
            );
            if (this.filteredPrestas) {
                this.infosTarifPrestationService.getMontantPrestaByStructure(this.structureId).subscribe(
                    (response: HttpResponse<ITarifPrestaStructure[]>) => {
                        const listMontantdejaChois = response.body || [];
                        console.log('listMontantdejaChois:', listMontantdejaChois);

                        // Créez un ensemble des prestations avec leurs montants
                        const prestationMontantsMap = new Map<number, number>();
                        listMontantdejaChois.forEach(prestationChoisi => {
                            console.log('prestationChoisi', prestationChoisi.prestation_id);
                            prestationMontantsMap.set(prestationChoisi.prestation_id, prestationChoisi.montant);
                        });
                        console.log('Prestation Montants Map:', prestationMontantsMap);

                        // Mettez à jour les prestations
                        this.filteredPrestas.infosTarifPrestaStructure.forEach(infoPrestation => {
                            const prestationMontant = prestationMontantsMap.get(infoPrestation.id);
                            if (prestationMontant !== undefined) {
                                infoPrestation.isChecked = true;
                                infoPrestation.montant = prestationMontant;
                            } else {
                                infoPrestation.isChecked = false;
                            }
                        });

                        console.log('Updated Prestations:', this.filteredPrestas.infosTarifPrestaStructure);
                    },
                    error => {
                        console.error('Error fetching prestation amounts:', error);
                    }
                );
            }
            console.log(' this.filteredPrestas', this.filteredPrestas);
        } else {
            // Réinitialiser la liste si l'entrée est vide
            this.filteredPrestas.infosTarifPrestaStructure = this.filteredPrestas.infosTarifPrestaStructure;
        }
    }

    save(): void {
        if (this.validationPrestationChoisis()) {
            this.isSaving = true;
            this.filteredPrestas.userInsertId = this.stateStorageService.getUserInfos().id;
            this.filteredPrestas.structureId = this.stateStorageService.getUserInfos().idStructure;
            console.log('this.filteredPrestas', this.filteredPrestas);
            if (this.filteredPrestas.prestationsChoisis) {
                this.subscribeToSaveResponse(this.infosTarifPrestationService.create(this.filteredPrestas));
            } else {
                this.afficheMessage("Vous n'avez pas choisi de nouvelle prestation .", 'danger');
            }
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IInfosPrestation>>): void {
        result.pipe(finalize(() => this.onSaveFinalize())).subscribe(() => this.onSaveSuccess(), () => this.onSaveError());
    }

    protected onSaveSuccess(): void {
        this.isSaving = false;
    }

    protected onSaveError(): void {
        this.isSaving = false;
    }

    protected onSaveFinalize(): void {
        this.isSaving = false;
    }

    protected sort(): string[] {
        const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }
    protected paginatePrestations(data: IInfosTarifPrestaStructure[], headers: HttpHeaders) {
        const linkHeader = headers.get('link');
        const totalCountHeader = headers.get('X-Total-Count');

        if (linkHeader) {
            this.links = this.parseLinks.parse(linkHeader);
        }
        if (totalCountHeader) {
            this.totalItems = parseInt(totalCountHeader, 10);
        }

        this.filteredPrestas.infosTarifPrestaStructure = data;

        // Récupérez les montants des prestations
        this.infosTarifPrestationService.getMontantPrestaByStructure(this.structureId).subscribe(
            (response: HttpResponse<ITarifPrestaStructure[]>) => {
                const listMontantdejaChois = response.body || [];
                console.log('listMontantdejaChois:', listMontantdejaChois);

                // Créez un ensemble des prestations avec leurs montants
                const prestationMontantsMap = new Map<number, number>();
                listMontantdejaChois.forEach(prestationChoisi => {
                    console.log('prestationChoisi', prestationChoisi.prestation_id);
                    prestationMontantsMap.set(prestationChoisi.prestation_id, prestationChoisi.montant);
                });
                console.log('Prestation Montants Map:', prestationMontantsMap);

                // Mettez à jour les prestations
                this.filteredPrestas.infosTarifPrestaStructure.forEach(infoPrestation => {
                    const prestationMontant = prestationMontantsMap.get(infoPrestation.id);
                    if (prestationMontant !== undefined) {
                        infoPrestation.isChecked = true;
                        infoPrestation.montant = prestationMontant;
                    } else {
                        infoPrestation.isChecked = false;
                    }
                });

                console.log('Updated Prestations:', this.filteredPrestas.infosTarifPrestaStructure);
            },
            error => {
                console.error('Error fetching prestation amounts:', error);
            }
        );
    }
    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}
