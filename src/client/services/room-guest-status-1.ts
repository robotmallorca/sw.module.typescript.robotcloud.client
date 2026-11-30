import type { AxiosInstance } from "axios";
import { RoomGuestStatus1Data } from "../../../types/services-data";
import { RoomGuestStatusConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceAlertClient, GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceHistoricClient } from "./generics";
import { RoomGuestStatus1AlertEventValue, ServiceTypeClient } from "../../../types/services";



export class RoomGuestStatusConfigClient extends GenericInstanceConfigClient<RoomGuestStatusConfigurationParams> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomGuestStatus_1", robotcloudApi);
  }
}

export class RoomGuestStatusDataClient extends GenericInstanceDataClient<RoomGuestStatus1Data> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomGuestStatus_1", robotcloudApi);
  }
}

export class RoomGuestStatusAlertClient extends GenericInstanceAlertClient<RoomGuestStatus1AlertEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomGuestStatus_1", robotcloudApi);
  }
}

export class RoomGuestStatusHistoricClient extends GenericInstanceHistoricClient<RoomGuestStatus1Data> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomGuestStatus_1", robotcloudApi);
  }
}

export class RoomGuestStatusClient implements ServiceTypeClient<RoomGuestStatus1Data, RoomGuestStatus1AlertEventValue, RoomGuestStatusConfigurationParams> {
  private _configurationClient: RoomGuestStatusConfigClient;
  private _dataClient: RoomGuestStatusDataClient;
  private _alertClient: RoomGuestStatusAlertClient;
  private _historicClient: RoomGuestStatusHistoricClient;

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
    this._configurationClient = new RoomGuestStatusConfigClient(robotcloudApi);
    this._dataClient = new RoomGuestStatusDataClient(robotcloudApi);
    this._alertClient = new RoomGuestStatusAlertClient(robotcloudApi);
    this._historicClient = new RoomGuestStatusHistoricClient(robotcloudApi);
  }
}

export const roomGuestStatusClient = new RoomGuestStatusClient();

