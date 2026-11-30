import type { AxiosInstance } from "axios";
import {
    CoolHeatProd1AlertEventValue,
    CoolHeatProd1DataEventValue,
    ServiceTypeClient
} from "../../../types/services";
import { CoolHeatProdConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceAlertClient, GenericInstanceHistoricClient } from "./generics";


export class CoolHeatProdConfigClient extends GenericInstanceConfigClient<CoolHeatProdConfigurationParams> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("CoolHeatProd_1", robotcloudApi);
    }
}

export class CoolHeatProdDataClient extends GenericInstanceDataClient<CoolHeatProd1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("CoolHeatProd_1", robotcloudApi);
    }
}

export class CoolHeatProdAlertClient extends GenericInstanceAlertClient<CoolHeatProd1AlertEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("CoolHeatProd_1", robotcloudApi);
    }
}

export class CoolHeatProdHistoricClient extends GenericInstanceHistoricClient<CoolHeatProd1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("CoolHeatProd_1", robotcloudApi);
    }
}

export class CoolHeatProdClient implements ServiceTypeClient<CoolHeatProd1DataEventValue, CoolHeatProd1AlertEventValue, CoolHeatProdConfigurationParams> {
    private _configurationClient: CoolHeatProdConfigClient;
    private _dataClient: CoolHeatProdDataClient;
    private _alertClient: CoolHeatProdAlertClient;
    private _historicClient: CoolHeatProdHistoricClient;

    get configuration() {
        return this._configurationClient;
    }
    get data() {
        return this._dataClient;
    }
    get alerts() {
        return this._alertClient;
    }
    get historic() {
        return this._historicClient;
    }

    constructor(robotcloudApi?: AxiosInstance) {
        this._configurationClient = new CoolHeatProdConfigClient(robotcloudApi);
        this._dataClient = new CoolHeatProdDataClient(robotcloudApi);
        this._alertClient = new CoolHeatProdAlertClient(robotcloudApi);
        this._historicClient = new CoolHeatProdHistoricClient(robotcloudApi);
    }
}

export const coolHeatProdClient = new CoolHeatProdClient();
