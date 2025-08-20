import { OnInit, Component, EventEmitter, Output, Input, ViewChild, ElementRef } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxExtendedPdfViewerModule, NgxExtendedPdfViewerService } from 'ngx-extended-pdf-viewer';
import { OrdonnanceService } from './ordonnance.service';
import { saveAs } from 'file-saver';
import { DomSanitizer } from '@angular/platform-browser';
import { Ordonnance } from 'app/shared/model/ordonnance.model';
import { IInfosOrdonnanceWithAssureAndDetails } from 'app/shared/model/infos-ordonnance-with-assure-and-details.model';
import { IUserInfos } from 'app/shared/dto/userInfos';
import * as jsPDF from 'jspdf';
import { Content } from '@angular/compiler/src/render3/r3_ast';

@Component({
    selector: 'jhi-ordonnance',
    templateUrl: './ordonnance-viewpdf.component.html',
    styleUrls: ['./ordonnance.scss']
})
export class OrdonnanceViewPdfComponent implements OnInit {
    @Input() infosOrdonnance: IInfosOrdonnanceWithAssureAndDetails;
    @Input() infosUser: IUserInfos;
    @Output() clickevent = new EventEmitter<string>();
    @ViewChild('contentPrint') content: ElementRef;

    numero: string;
    name = 'html2canvas capture in Angular';
    capturedImage;

    constructor(private activeModal: NgbActiveModal) {}
    ngOnInit() {
        //doc.save('ORDONNANCE.pdf');
        /*
       doc.addHTML(this.content.nativeElement, function() {
       //doc.save('ORD-.pdf');
       });
       */
    }

    close() {
        this.clickevent.emit('closed');
        this.activeModal.dismiss('Succès');
    }
    downloadPDF() {
        this.generarPDF();
        //this.downloadPDF2();
        //this.clickme();

        /*
       var canvas = document.getElementsByTagName("contentPrint");
        var imgData = document.getElementById("contentPrint")[0].toDataURL('image/png');              
        var doc = new jsPDF('p', 'mm');
        doc.addImage(imgData, 'PNG', 10, 10);
        doc.save('sample-file.pdf');*/

        /*
        var data = document.getElementById('contentPrint');  
        console.log('maman merci ',data);
        //data = this.content.nativeElement.innerHTML;
        html2canvas(data).then(canvas => {  
        // Few necessary setting options  
        var imgWidth = 208;   
        var pageHeight = 295;    
        var imgHeight = canvas.height * imgWidth / canvas.width;  
        var heightLeft = imgHeight;  
    
        const contentDataURL = canvas.toDataURL('image/png')  
        let pdf = new jsPDF('p', 'mm', 'a4'); // A4 size page of PDF  
        var position = 0;  
        pdf.addImage(contentDataURL, 'PNG', 0, position, imgWidth, imgHeight)  
        pdf.save('MYPdf.pdf'); // Generated PDF   
        });  
        */
    }

    downloadPDF2() {
        //MARCHE

        let doc = new jsPDF('l', 'mm', [205, 297]);
        //doc.
        doc.addHTML(this.content.nativeElement, 0, 0, { format: 'PNG', background: '#ffffff', useFor: 'content' }, function() {
            doc.save('ORD-.pdf');
            //doc.save('ORD-'+this.infosOrdonnance.ordonnance.numero+'.pdf');
        });

        /*
        let doc = new jsPDF();
        let specialElementHandlers = {
            '#editor': function(element, renderer){
                return true;
            }
        };
        let content = this.content.nativeElement;
        doc.fromHTML(content.innerHTML,15,15,{
            'width':50,
            'elementHandlers':specialElementHandlers
        }, function() {
            doc.save('ORD-.pdf');
        });
        */
    }

    generarPDF() {
        const div = document.getElementById('contentPrint');
        const options = {
            //background: 'white',
            scale: 3
        };

        html2canvas(div, options)
            .then(canvas => {
                var img = canvas.toDataURL('image/PNG');
                var doc = new jsPDF('l', 'mm', 'a4');

                // Add image Canvas to PDF
                const bufferX = 5;
                const bufferY = 5;
                //const imgProps = (<any>doc).getImageProperties(img);
                //const pdfWidth = doc.internal.pageSize.getWidth() - 2 * bufferX;
                //const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
                doc.addImage(img, 'PNG', bufferX, bufferY, 130, 120, undefined, 'FAST');

                return doc;
            })
            .then(doc => {
                doc.save('ordonnance.pdf');
            });
    }

    clickme() {
        html2canvas(document.querySelector('#contentPrint')).then(canvas => {
            //debugger;

            /// document.body.appendChild(canvas);
            this.capturedImage = canvas.toDataURL();
            console.log('canvas.toDataURL() -->' + this.capturedImage);
            // this will contain something like (note the ellipses for brevity), console.log cuts it off
            // "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAa0AAAB3CAYAAACwhB/KAAAXr0lEQVR4Xu2dCdiNZf7HP/ZQkpQtaUxDjYYoTSYlURMhGlmKa..."

            canvas.toBlob(function(blob) {
                //  just pass blob to something expecting a blob
                // somfunc(blob);

                // Same as canvas.toDataURL(), just longer way to do it.
                var reader = new FileReader();
                //debugger;
                reader.readAsDataURL(blob);
                reader.onloadend = function() {
                    let base64data = reader.result;
                    console.log('Base64--> ' + base64data);
                };
            });
        });
    }
}
