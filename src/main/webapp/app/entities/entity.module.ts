import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

@NgModule({
    imports: [
        RouterModule.forChild([
            {
                path: 'convention',
                loadChildren: './convention/convention.module#SitfacgatewayConventionModule'
            },
            {
                path: 'compte-user',
                loadChildren: './compte-user/compte-user.module#SitfacgatewayCompteUserModule'
            },
            {
                path: 'compte-prestataire',
                loadChildren: './compte-prestataire/compte-prestataire.module#SitfacgatewayComptePrestataireModule'
            },
            {
                path: 'tarif-presta-structure',
                loadChildren: './tarif-presta-structure/tarif-presta-structure.module#SitfacgatewayTarifPrestaStructureModule'
            },

            {
                path: 'nature-facture',
                loadChildren: './nature-facture/nature-facture.module#SitfacgatewayNatureFactureModule'
            },
            {
                path: 'detail-facture-global',
                loadChildren: './detail-facture-global/detail-facture-global.module#SitfacgatewayDetailFactureGlobalModule'
            },
            {
                path: 'detail-facture-indiv-presta',
                loadChildren: './detail-facture-indiv-presta/detail-facture-indiv-presta.module#SitfacgatewayDetailFactureIndivPrestaModule'
            },
            {
                path: 'ordonnance',
                loadChildren: './ordonnance/ordonnance.module#SitfacgatewayOrdonnanceModule'
            },
            {
                path: 'detail-ordonnance',
                loadChildren: './detail-ordonnance/detail-ordonnance.module#SitfacgatewayDetailOrdonnanceModule'
            },
            {
                path: 'detail-ordonnance-medic',
                loadChildren: './detail-ordonnance-medic/detail-ordonnance-medic.module#SitfacgatewayDetailOrdonnanceMedicModule'
            },
            {
                path: 'facture-individuel',
                loadChildren: './facture-individuel/facture-individuel.module#SitfacgatewayFactureIndividuelModule'
            },
            {
                path: 'facture-globale',
                loadChildren: './facture-globale/facture-globale.module#SitfacgatewayFactureGlobaleModule'
            },
            {
                path: 'enrol-user',
                loadChildren: './enrol-user/enrol-user.module#SitfacgatewayEnrolUserModule'
            },
            // {
            //     path: 'enrol-user',
            //     loadChildren: './enrol-user/enrol-user.module#SitfacgatewayEnrolUserModule'
            // },
            {
                path: 'detail-facture-indiv-presta',
                loadChildren: './detail-facture-indiv-presta/detail-facture-indiv-presta.module#SitfacgatewayDetailFactureIndivPrestaModule'
            },
            {
                path: 'pathologie',
                loadChildren: './pathologie/pathologie.module#SitfacgatewayPathologieModule'
            },
            {
                path: 'factureindividuelle-pathologie',
                loadChildren:
                    './factureindividuelle-pathologie/factureindividuelle-pathologie.module#SitfacgatewayFactureindividuellePathologieModule'
            },
            {
                path: 'detail-facture-indiv-presta',
                loadChildren: './detail-facture-indiv-presta/detail-facture-indiv-presta.module#SitfacgatewayDetailFactureIndivPrestaModule'
            },
            {
                path: 'facture-individuel',
                loadChildren: './facture-individuel/facture-individuel.module#SitfacgatewayFactureIndividuelModule'
            },
            {
                path: 'facture-individuel',
                loadChildren: './facture-individuel/facture-individuel.module#SitfacgatewayFactureIndividuelModule'
            },
            {
                path: 'detail-ordonnance-presta',
                loadChildren: './detail-ordonnance-presta/detail-ordonnance-presta.module#SitfacgatewayDetailOrdonnancePrestaModule'
            },
            {
                path: 'detail-ordonnance-presta',
                loadChildren: './detail-ordonnance-presta/detail-ordonnance-presta.module#SitfacgatewayDetailOrdonnancePrestaModule'
            },
            {
                path: 'ordonnance',
                loadChildren: './ordonnance/ordonnance.module#SitfacgatewayOrdonnanceModule'
            },
            {
                path: 'facture-individuel',
                loadChildren: './facture-individuel/facture-individuel.module#SitfacgatewayFactureIndividuelModule'
            },
            {
                path: 'detail-facture-indiv-presta',
                loadChildren: './detail-facture-indiv-presta/detail-facture-indiv-presta.module#SitfacgatewayDetailFactureIndivPrestaModule'
            },
            {
                path: 'detail-facture-indiv-presta',
                loadChildren: './detail-facture-indiv-presta/detail-facture-indiv-presta.module#SitfacgatewayDetailFactureIndivPrestaModule'
            },
            {
                path: 'ordonnance',
                loadChildren: './ordonnance/ordonnance.module#SitfacgatewayOrdonnanceModule'
            },
            {
                path: 'detail-ordonnance-medic',
                loadChildren: './detail-ordonnance-medic/detail-ordonnance-medic.module#SitfacgatewayDetailOrdonnanceMedicModule'
            },
            {
                path: 'categorie',
                loadChildren: './categorie/categorie.module#SitfacgatewayCategorieModule'
            },
            {
                path: 'produit',
                loadChildren: './produit/produit.module#SitfacgatewayProduitModule'
            },
            {
                path: 'stock',
                loadChildren: './stock/stock.module#SitfacgatewayStockModule'
            },
            {
                path: 'prestation-produit',
                loadChildren: './prestation-produit/prestation-produit.module#SitfacgatewayPrestationProduitModule'
            },
            {
                path: 'entree',
                loadChildren: './entree/entree.module#SitfacgatewayEntreeModule'
            },
            {
                path: 'sortie',
                loadChildren: './sortie/sortie.module#SitfacgatewaySortieModule'
            },
            {
                path: 'detail-entree',
                loadChildren: './detail-entree/detail-entree.module#SitfacgatewayDetailEntreeModule'
            },
            {
                path: 'facture-indiv-sortie',
                loadChildren: './facture-indiv-sortie/facture-indiv-sortie.module#SitfacgatewayFactureIndivSortieModule'
            },
            {
                path: 'facture-individuel-rejet',
                loadChildren: './facture-individuel-rejet/facture-individuel-rejet.module#SitfacgatewayFactureIndividuelRejetModule'
            },
            {
                path: 'motif-rejet-facture',
                loadChildren: './motif-rejet-facture/motif-rejet-facture.module#SitfacgatewayMotifRejetFactureModule'
            },
            {
                path: 'facture-individuel-rejet',
                loadChildren: './facture-individuel-rejet/facture-individuel-rejet.module#SitfacgatewayFactureIndividuelRejetModule'
            },
            {
                path: 'inventaire',
                loadChildren: './inventaire/inventaire.module#SitfacgatewayInventaireModule'
            },
            {
                path: 'tarif',
                loadChildren: './tarif/tarif.module#SitfacgatewayTarifModule'
            },
            {
                path: 'tarif-prestation',
                loadChildren: './tarif-prestation/tarif-prestation.module#SitfacgatewayTarifPrestationModule'
            },
            {
                path: 'type-client',
                loadChildren: './type-client/type-client.module#SitfacgatewayTypeClientModule'
            },
            {
                path: 'client',
                loadChildren: './client/client.module#SitfacgatewayClientModule'
            },
            {
                path: 'rendez-vous',
                loadChildren: './rendez-vous/rendez-vous.module#SitfacRendezVousModule'
            },
            {
                path: 'services',
                loadChildren: './sitfac/services/services.module#SitfacServicesModule'
            },
            {
                path: 'prestataire-soins',
                loadChildren: './sitfac/prestataire-soins/prestataire-soins.module#SitfacPrestataireSoinsModule'
            },

            {
                path: 'convention-udam',
                loadChildren: './convention-udam/convention-udam.module#SitfacgatewayConventionUdamModule'
            }
            /* jhipster-needle-add-entity-route - JHipster will add entity modules routes here */
        ])
    ],
    declarations: [],
    entryComponents: [],
    providers: [],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayEntityModule {}
