import type { AxiosInstance } from "axios";
import {
    CoolHeatTemperature1AlertEventValue,
    CoolHeatTemperature1DataEventValue,
    ServiceTypeClient
} from "../../../types/services";
import { CoolHeatTemperatureConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceAlertClient, GenericInstanceHistoricClient } from "./generics";


export class CoolHeatTemperatureConfigClient extends GenericInstanceConfigClient<CoolHeatTemperatureConfigurationParams> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("CoolHeatTemperature_1", robotcloudApi);
    }
}

export class CoolHeatTemperatureDataClient extends GenericInstanceDataClient<CoolHeatTemperature1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("CoolHeatTemperature_1", robotcloudApi);
    }
}

export class CoolHeatTemperatureAlertClient extends GenericInstanceAlertClient<CoolHeatTemperature1AlertEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("CoolHeatTemperature_1", robotcloudApi);
    }
}

export class CoolHeatTemperatureHistoricClient extends GenericInstanceHistoricClient<CoolHeatTemperature1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("CoolHeatTemperature_1", robotcloudApi);
    }
}

export class CoolHeatTemperatureClient implements ServiceTypeClient<CoolHeatTemperature1DataEventValue, CoolHeatTemperature1AlertEventValue, CoolHeatTemperatureConfigurationParams> {
    private _configurationClient: CoolHeatTemperatureConfigClient;
    private _dataClient: CoolHeatTemperatureDataClient;
    private _alertClient: CoolHeatTemperatureAlertClient;
    private _historicClient: CoolHeatTemperatureHistoricClient;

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
        this._configurationClient = new CoolHeatTemperatureConfigClient(robotcloudApi);
        this._dataClient = new CoolHeatTemperatureDataClient(robotcloudApi);
        this._alertClient = new CoolHeatTemperatureAlertClient(robotcloudApi);
        this._historicClient = new CoolHeatTemperatureHistoricClient(robotcloudApi);
    }
}

export const coolHeatTemperatureClient = new CoolHeatTemperatureClient();
