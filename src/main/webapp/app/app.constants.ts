// These constants are injected via webpack environment variables.
// You can add more variables in webpack.common.js or in profile specific webpack.<dev|prod>.js files.
// If you change the values in the webpack config files, you need to re run webpack to update the application

export const VERSION = process.env.VERSION;
export const DEBUG_INFO_ENABLED: boolean = !!process.env.DEBUG_INFO_ENABLED;
export const SERVER_API_URL = process.env.SERVER_API_URL;
export const BUILD_TIMESTAMP = process.env.BUILD_TIMESTAMP;

//DEPLOIEMENT CMU
// export const SERVER_API_SITFAC_URL = 'http://gestamo.anacmu.sn:7071/';
// export const SERVER_API_FINANCE_URL = 'http://gestamo.anacmu.sn:6061/';
// export const SERVER_API_GESTAM_URL = 'http://gestamo.anacmu.sn:9091/';
// export const SERVER_API_ADMIN_URL = 'http://gestamo.anacmu.sn:8081/';
// export const SERVER_API_STOCK_URL = 'http://gestamo.anacmu.sn:5051/';
// export const SERVER_API_GESTUDAM_URL = 'http://gestamo.anacmu.sn:3031/';

//Deploiement SENUM
/*export const SERVER_API_ADMIN_URL = SERVER_API_URL + '/admin/';
export const SERVER_API_GESTAM_URL = SERVER_API_URL + '/gestam/';
export const SERVER_API_GESTUDAM_URL = SERVER_API_URL + '/udam/';
export const SERVER_API_SITFAC_URL = SERVER_API_URL + '/sitfac/';
export const SERVER_API_FINANCE_URL = SERVER_API_URL + '/finance/';
export const SERVER_API_STOCK_URL = SERVER_API_URL + '/gestionstock/';*/

export const SERVER_API_SITFAC_URL = 'http://localhost:7071/';
export const SERVER_API_FINANCE_URL = 'http://localhost:6061/';
export const SERVER_API_GESTAM_URL = 'http://localhost:9091/';
export const SERVER_API_GESTUDAM_URL = 'http://localhost:3031/';
export const SERVER_API_ADMIN_URL = 'http://localhost:8081/';
export const SERVER_API_STOCK_URL = 'http://localhost:5051/';

/*export const SERVER_API_ADMIN_URL = 'https://adminbksigicmu.sec.gouv.sn/';
export const SERVER_API_GESTAM_URL = 'https://gestambksigicmu.sec.gouv.sn/';
export const SERVER_API_ADMINGATWAY_URL = 'https://adminsigicmu.sec.gouv.sn/';
export const SERVER_API_SITFAC_URL = 'https://sitfacbksigicmu.sec.gouv.sn/';
export const SERVER_API_FINANCE_URL = 'https://financesigicmu.sec.gouv.sn/';
export const SERVER_API_STOCK_URL = 'https://gestocksigicmu.sec.gouv.sn/';*/

export const SERVICE_APPLICATION = 'SITFAC';

export const CODE_DISTRICT = 'DS';
