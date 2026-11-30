import type { AxiosInstance } from "axios";
import {
    PowerMeter1AlertEventValue,
    PowerMeter1DataEventValue,
    ServiceTypeClient
} from "../../../types/services";
import { PowerMeterConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceAlertClient, GenericInstanceHistoricClient } from "./generics";


export class PowerMeterConfigClient extends GenericInstanceConfigClient<PowerMeterConfigurationParams> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("PowerMeter_1", robotcloudApi);
    }
}

export class PowerMeterDataClient extends GenericInstanceDataClient<PowerMeter1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("PowerMeter_1", robotcloudApi);
    }
}

export class PowerMeterAlertClient extends GenericInstanceAlertClient<PowerMeter1AlertEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("PowerMeter_1", robotcloudApi);
    }
}

export class PowerMeterHistoricClient extends GenericInstanceHistoricClient<PowerMeter1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("PowerMeter_1", robotcloudApi);
    }
}

export class PowerMeterClient implements ServiceTypeClient<PowerMeter1DataEventValue, PowerMeter1AlertEventValue, PowerMeterConfigurationParams> {
    private _configurationClient: PowerMeterConfigClient;
    private _dataClient: PowerMeterDataClient;
    private _alertClient: PowerMeterAlertClient;
    private _historicClient: PowerMeterHistoricClient;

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
        this._configurationClient = new PowerMeterConfigClient(robotcloudApi);
        this._dataClient = new PowerMeterDataClient(robotcloudApi);
        this._alertClient = new PowerMeterAlertClient(robotcloudApi);
        this._historicClient = new PowerMeterHistoricClient(robotcloudApi);
    }
}

export const powerMeterClient = new PowerMeterClient();
