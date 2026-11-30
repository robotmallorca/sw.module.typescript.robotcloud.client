import type { AxiosInstance } from "axios";
import { TemporizedOutputConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceAlertClient, GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceHistoricClient } from "./generics";
import { TemporizedOutput1Data ,TemporizedOutput1AlertEventValue, ServiceTypeClient } from "../../../types/services";



export class TemporizedOutputConfigClient extends GenericInstanceConfigClient<TemporizedOutputConfigurationParams> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("TemporizedOutput_1", robotcloudApi);
    }
}

export class TemporizedOutputDataClient extends GenericInstanceDataClient<TemporizedOutput1Data> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("TemporizedOutput_1", robotcloudApi);
    }
}

export class TemporizedOutputAlertClient extends GenericInstanceAlertClient<TemporizedOutput1AlertEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("TemporizedOutput_1", robotcloudApi);
    }
}

export class TemporizedOutputHistoricClient extends GenericInstanceHistoricClient<TemporizedOutput1Data> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("TemporizedOutput_1", robotcloudApi);
    }
}

export class TemporizedOutputClient implements ServiceTypeClient<TemporizedOutput1Data, TemporizedOutput1AlertEventValue, TemporizedOutputConfigurationParams> {
    private _configurationClient: TemporizedOutputConfigClient;
    private _dataClient: TemporizedOutputDataClient;
    private _alertClient: TemporizedOutputAlertClient;
    private _historicClient: TemporizedOutputHistoricClient;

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
        this._configurationClient = new TemporizedOutputConfigClient(robotcloudApi);
        this._dataClient = new TemporizedOutputDataClient(robotcloudApi);
        this._alertClient = new TemporizedOutputAlertClient(robotcloudApi);
        this._historicClient = new TemporizedOutputHistoricClient(robotcloudApi);
    }
}

export const temporizedOutputClient = new TemporizedOutputClient();
