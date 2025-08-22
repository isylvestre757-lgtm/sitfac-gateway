import { Component, OnInit } from '@angular/core';
import { FactureGlobaleRejetService } from './facture-globale-rejet.service';
import { IFactureGlobaleRejet } from 'app/shared/model/facture-globale-rejet.model';

@Component({
    selector: 'jhi-facture-globale-rejet',
    templateUrl: './facture-globale-rejet.component.html'
})
export class FactureGlobaleRejetComponent implements OnInit {
    facturesRejetees: IFactureGlobaleRejet[] = [];
    isLoading = false;

    constructor(private factureGlobaleRejetService: FactureGlobaleRejetService) {}

    ngOnInit() {
        this.loadAll();
    }

    loadAll() {
        this.isLoading = true;
        this.factureGlobaleRejetService.query().subscribe(
            res => {
                this.facturesRejetees = res.body || [];
                this.isLoading = false;
            },
            () => {
                this.isLoading = false;
            }
        );
    }
}
