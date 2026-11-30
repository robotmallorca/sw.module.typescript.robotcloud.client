import type { AxiosInstance } from "axios";
import {
    RoomBlePairing1AlertEventValue,
    RoomBlePairing1DataEventValue,
    ServiceTypeClient
} from "../../../types/services";
import { RoomBlePairingConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceAlertClient, GenericInstanceHistoricClient } from "./generics";


export class RoomBlePairingConfigClient extends GenericInstanceConfigClient<RoomBlePairingConfigurationParams> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("RoomBlePairing_1", robotcloudApi);
    }
}

export class RoomBlePairingDataClient extends GenericInstanceDataClient<RoomBlePairing1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("RoomBlePairing_1", robotcloudApi);
    }
}

export class RoomBlePairingAlertClient extends GenericInstanceAlertClient<RoomBlePairing1AlertEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("RoomBlePairing_1", robotcloudApi);
    }
}

export class RoomBlePairingHistoricClient extends GenericInstanceHistoricClient<RoomBlePairing1DataEventValue> {
    constructor(robotcloudApi?: AxiosInstance) {
        super("RoomBlePairing_1", robotcloudApi);
    }
}

export class RoomBlePairingClient implements ServiceTypeClient<RoomBlePairing1DataEventValue, RoomBlePairing1AlertEventValue, RoomBlePairingConfigurationParams> {
    private _configurationClient: RoomBlePairingConfigClient;
    private _dataClient: RoomBlePairingDataClient;
    private _alertClient: RoomBlePairingAlertClient;
    private _historicClient: RoomBlePairingHistoricClient;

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
        this._configurationClient = new RoomBlePairingConfigClient(robotcloudApi);
        this._dataClient = new RoomBlePairingDataClient(robotcloudApi);
        this._alertClient = new RoomBlePairingAlertClient(robotcloudApi);
        this._historicClient = new RoomBlePairingHistoricClient(robotcloudApi);
    }
}

export const roomBlePairingClient = new RoomBlePairingClient();
