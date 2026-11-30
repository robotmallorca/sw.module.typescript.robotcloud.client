import type { AxiosInstance } from "axios";
import {
    GenericTemperature1AlertEventValue,
    GenericTemperature1DataEventValue,
    ServiceTypeClient
} from "../../../types/services";
import { GenericTemperatureConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceAlertClient, GenericInstanceHistoricClient } from "./generics";


export class GenericTemperatureConfigClient extends GenericInstanceConfigClient<GenericTemperatureConfigurationParams> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("GenericTemperature_1", robotcloudApi);
    }
}

export class GenericTemperatureDataClient extends GenericInstanceDataClient<GenericTemperature1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("GenericTemperature_1", robotcloudApi);
    }
}

export class GenericTemperatureAlertClient extends GenericInstanceAlertClient<GenericTemperature1AlertEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("GenericTemperature_1", robotcloudApi);
    }
}

export class GenericTemperatureHistoricClient extends GenericInstanceHistoricClient<GenericTemperature1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("GenericTemperature_1", robotcloudApi);
    }
}

export class GenericTemperatureClient implements ServiceTypeClient<GenericTemperature1DataEventValue, GenericTemperature1AlertEventValue, GenericTemperatureConfigurationParams> {
    private _configurationClient: GenericTemperatureConfigClient;
    private _dataClient: GenericTemperatureDataClient;
    private _alertClient: GenericTemperatureAlertClient;
    private _historicClient: GenericTemperatureHistoricClient;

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
        this._configurationClient = new GenericTemperatureConfigClient(robotcloudApi);
        this._dataClient = new GenericTemperatureDataClient(robotcloudApi);
        this._alertClient = new GenericTemperatureAlertClient(robotcloudApi);
        this._historicClient = new GenericTemperatureHistoricClient(robotcloudApi);
    }
}

export const genericTemperatureClient = new GenericTemperatureClient();
