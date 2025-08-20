import { NgModule } from '@angular/core';

import { SitfacgatewaySharedLibsModule, JhiAlertComponent, JhiAlertErrorComponent } from './';

@NgModule({
    imports: [SitfacgatewaySharedLibsModule],
    declarations: [JhiAlertComponent, JhiAlertErrorComponent],
    exports: [SitfacgatewaySharedLibsModule, JhiAlertComponent, JhiAlertErrorComponent]
})
export class SitfacgatewaySharedCommonModule {}
