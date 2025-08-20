import { OnInit, Component, EventEmitter, Output, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxExtendedPdfViewerModule, NgxExtendedPdfViewerService } from 'ngx-extended-pdf-viewer';

import { saveAs } from 'file-saver';
import { DomSanitizer } from '@angular/platform-browser';
import * as jsPDF from 'jspdf';
@Component({
    selector: 'jhi-facture-globale',
    templateUrl: './facture-globale-viewpdf-facture-indiv.component.html',
    styleUrls: ['./facture-globale.scss']
})
export class FactureGlobaleViewPdfFactureIndivComponent implements OnInit {
    @Input() infosFacture: any;
    @Output() clickevent = new EventEmitter<string>();

    chemin: any;
    page: any;

    constructor(private activeModal: NgbActiveModal) {}

    ngOnInit() {}

    close() {
        this.clickevent.emit('closed');
        this.activeModal.dismiss('Succès');
    }

    // telecharger() {
    //     let fileName = this.numFacture + '.pdf';
    //     let a = document.createElement('a');
    //     document.body.appendChild(a);
    //     a.href = this.pdfSource;
    //     a.download = fileName;
    //     a.click();
    // }

    downloadPDF() {
        const div = document.getElementById('contentPrint');
        const options = {
            //background: 'white',
            scale: 3
        };

        html2canvas(div, options)
            .then(canvas => {
                var img = canvas.toDataURL('image/PNG');
                var doc = new jsPDF('p', 'mm', 'a4');

                // Add image Canvas to PDF
                const bufferX = 5;
                const bufferY = 5;
                //const imgProps = (<any>doc).getImageProperties(img);
                //const pdfWidth = doc.internal.pageSize.getWidth() - 2 * bufferX;
                //const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
                doc.addImage(img, 'PNG', bufferX, bufferY, 198, 280, undefined, 'FAST');

                return doc;
            })
            .then(doc => {
                doc.save('facture.pdf');
            });
    }
}
