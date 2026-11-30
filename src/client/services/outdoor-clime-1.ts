import type { AxiosInstance } from "axios";
import {
    OutdoorClime1AlertEventValue,
    OutdoorClime1DataEventValue,
    ServiceTypeClient
} from "../../../types/services";
import { OutdoorClimeConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceAlertClient, GenericInstanceHistoricClient } from "./generics";


export class OutdoorClimeConfigClient extends GenericInstanceConfigClient<OutdoorClimeConfigurationParams> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("OutdoorClime_1", robotcloudApi);
    }
}

export class OutdoorClimeDataClient extends GenericInstanceDataClient<OutdoorClime1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("OutdoorClime_1", robotcloudApi);
    }
}

export class OutdoorClimeAlertClient extends GenericInstanceAlertClient<OutdoorClime1AlertEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("OutdoorClime_1", robotcloudApi);
    }
}

export class OutdoorClimeHistoricClient extends GenericInstanceHistoricClient<OutdoorClime1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("OutdoorClime_1", robotcloudApi);
    }
}

export class OutdoorClimeClient implements ServiceTypeClient<OutdoorClime1DataEventValue, OutdoorClime1AlertEventValue, OutdoorClimeConfigurationParams> {
    private _configurationClient: OutdoorClimeConfigClient;
    private _dataClient: OutdoorClimeDataClient;
    private _alertClient: OutdoorClimeAlertClient;
    private _historicClient: OutdoorClimeHistoricClient;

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
        this._configurationClient = new OutdoorClimeConfigClient(robotcloudApi);
        this._dataClient = new OutdoorClimeDataClient(robotcloudApi);
        this._alertClient = new OutdoorClimeAlertClient(robotcloudApi);
        this._historicClient = new OutdoorClimeHistoricClient(robotcloudApi);
    }
}

export const outdoorClimeClient = new OutdoorClimeClient();
