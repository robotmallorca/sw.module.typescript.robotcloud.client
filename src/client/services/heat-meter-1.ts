import type { AxiosInstance } from "axios";
import {
    HeatMeter1AlertEventValue,
    HeatMeter1DataEventValue,
    ServiceTypeClient
} from "../../../types/services";
import { HeatMeterConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceAlertClient, GenericInstanceHistoricClient } from "./generics";


export class HeatMeterConfigClient extends GenericInstanceConfigClient<HeatMeterConfigurationParams> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("HeatMeter_1", robotcloudApi);
    }
}

export class HeatMeterDataClient extends GenericInstanceDataClient<HeatMeter1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("HeatMeter_1", robotcloudApi);
    }
}

export class HeatMeterAlertClient extends GenericInstanceAlertClient<HeatMeter1AlertEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("HeatMeter_1", robotcloudApi);
    }
}

export class HeatMeterHistoricClient extends GenericInstanceHistoricClient<HeatMeter1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("HeatMeter_1", robotcloudApi);
    }
}

export class HeatMeterClient implements ServiceTypeClient<HeatMeter1DataEventValue, HeatMeter1AlertEventValue, HeatMeterConfigurationParams> {
    private _configurationClient: HeatMeterConfigClient;
    private _dataClient: HeatMeterDataClient;
    private _alertClient: HeatMeterAlertClient;
    private _historicClient: HeatMeterHistoricClient;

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
        this._configurationClient = new HeatMeterConfigClient(robotcloudApi);
        this._dataClient = new HeatMeterDataClient(robotcloudApi);
        this._alertClient = new HeatMeterAlertClient(robotcloudApi);
        this._historicClient = new HeatMeterHistoricClient(robotcloudApi);
    }
}

export const heatMeterClient = new HeatMeterClient();
