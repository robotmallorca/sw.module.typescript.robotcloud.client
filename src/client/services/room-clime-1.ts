import type { AxiosInstance } from "axios";
import { RoomClime1AlertEventValue } from "../../../types/RobotCloudClient";
import { RoomClime1Data } from "../../../types/services-data";
import { RoomClimeConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceAlertClient, GenericInstanceHistoricClient } from "./generics";
import { ServiceTypeClient } from "../../../types/services";


export type RoomClimeAlertsKeys =
  | "high_temperature"
  | "low_temperature"
  | "high_humidity"
  | "fancoil_on_overtime";

export class RoomClimeConfigClient extends GenericInstanceConfigClient<RoomClimeConfigurationParams> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomClime_1", robotcloudApi);
  }
}

export class RoomClimeDataClient extends GenericInstanceDataClient<RoomClime1Data> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomClime_1", robotcloudApi);
  }
}

export class RoomClimeAlertClient extends GenericInstanceAlertClient<RoomClime1AlertEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomClime_1", robotcloudApi);
  }
}

export class RoomClimeHistoricClient extends GenericInstanceHistoricClient<RoomClime1Data> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomClime_1", robotcloudApi);
  }
}

export class RoomClimeClient implements ServiceTypeClient<RoomClime1Data, RoomClime1AlertEventValue, RoomClimeConfigurationParams> {
  private _configurationClient: RoomClimeConfigClient;
  private _dataClient: RoomClimeDataClient;
  private _alertClient: RoomClimeAlertClient;
  private _historicClient: RoomClimeHistoricClient;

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
    this._configurationClient = new RoomClimeConfigClient(robotcloudApi);
    this._dataClient = new RoomClimeDataClient(robotcloudApi);
    this._alertClient = new RoomClimeAlertClient(robotcloudApi);
    this._historicClient = new RoomClimeHistoricClient(robotcloudApi);
  }
}

export const roomClimeClient = new RoomClimeClient();

