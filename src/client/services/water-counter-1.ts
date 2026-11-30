import type { AxiosInstance } from "axios";
import { WaterCounterConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceAlertClient, GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceHistoricClient } from "./generics";
import { WaterCounter1Data ,WaterCounter1AlertEventValue, ServiceTypeClient } from "../../../types/services";



export class WaterCounterConfigClient extends GenericInstanceConfigClient<WaterCounterConfigurationParams> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("WaterCounter_1", robotcloudApi);
    }
}

export class WaterCounterDataClient extends GenericInstanceDataClient<WaterCounter1Data> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("WaterCounter_1", robotcloudApi);
    }
}

export class WaterCounterAlertClient extends GenericInstanceAlertClient<WaterCounter1AlertEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("WaterCounter_1", robotcloudApi);
    }
}

export class WaterCounterHistoricClient extends GenericInstanceHistoricClient<WaterCounter1Data> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("WaterCounter_1", robotcloudApi);
    }
}

export class WaterCounterClient implements ServiceTypeClient<WaterCounter1Data, WaterCounter1AlertEventValue, WaterCounterConfigurationParams> {
    private _configurationClient: WaterCounterConfigClient;
    private _dataClient: WaterCounterDataClient;
    private _alertClient: WaterCounterAlertClient;
    private _historicClient: WaterCounterHistoricClient;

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
        this._configurationClient = new WaterCounterConfigClient(robotcloudApi);
        this._dataClient = new WaterCounterDataClient(robotcloudApi);
        this._alertClient = new WaterCounterAlertClient(robotcloudApi);
        this._historicClient = new WaterCounterHistoricClient(robotcloudApi);
    }
}

export const watercounterClient = new WaterCounterClient();
