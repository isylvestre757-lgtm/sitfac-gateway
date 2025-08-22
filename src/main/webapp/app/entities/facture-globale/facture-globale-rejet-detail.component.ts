import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FactureGlobaleRejetService } from './facture-globale-rejet.service';
import { IFactureGlobaleRejet } from 'app/shared/model/facture-globale-rejet.model';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';

@Component({
    selector: 'jhi-facture-globale-rejet-detail',
    templateUrl: './facture-globale-rejet-detail.component.html'
})
export class FactureGlobaleRejetDetailComponent implements OnInit {
    factureGlobaleRejet: IFactureGlobaleRejet | null = null;
    facturesIndividuelles: IFactureIndividuel[] = [];
    isLoading = false;

    constructor(private route: ActivatedRoute, private factureService: FactureGlobaleRejetService) {}

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            const id = params['id'];
            if (id) {
                this.loadFactureGlobaleRejet(id);
            }
        });
    }

    loadFactureGlobaleRejet(id: number): void {
        this.isLoading = true;
        this.factureService.find(id).subscribe(
            response => {
                this.factureGlobaleRejet = response.body;
                if (this.factureGlobaleRejet && this.factureGlobaleRejet.factureGlobale && this.factureGlobaleRejet.factureGlobale.id) {
                    console.log('ID de la facture globale à charger :', this.factureGlobaleRejet.factureGlobale.id);

                    this.loadFacturesIndividuelles(this.factureGlobaleRejet.factureGlobale.id);
                    console.log('Factures globale detail :', this.factureGlobaleRejet);
                }
            },
            error => {
                console.error('Erreur lors du chargement de la facture globale rejetée', error);
                this.isLoading = false;
            }
        );
    }

    loadFacturesIndividuelles(fgId: number): void {
        console.log('Appel listFacturesIndividuellesByFactureGlobale avec fgId=', fgId);

        this.factureService.listFacturesIndividuellesByFactureGlobale(fgId).subscribe(
            response => {
                const rawFactures = response.body || [];

                // 👉 Étape clé : parser le dataObject si présent
                this.facturesIndividuelles = rawFactures.map(facture => {
                    if (facture.dataObject) {
                        try {
                            const parsed = JSON.parse(facture.dataObject);
                            facture.dataParsed = parsed;
                            facture.prestations = parsed.fiPDF && parsed.fiPDF.prestations ? parsed.fiPDF.prestations : [];
                        } catch (e) {
                            console.warn('Erreur de parsing JSON', facture.dataObject, e);
                            facture.prestations = [];
                        }
                    }
                    return facture;
                });

                console.log('Factures individuelles chargées :', this.facturesIndividuelles);

                this.isLoading = false;
            },
            error => {
                console.error('Erreur lors du chargement des factures individuelles', error);
                this.isLoading = false;
            }
        );
    }

    previousState(): void {
        window.history.back();
    }
}
