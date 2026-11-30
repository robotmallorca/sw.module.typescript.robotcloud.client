import type { AxiosInstance } from "axios";
import { RoomConsumes1AlertEventValue } from "../../../types/RobotCloudClient";
import { ServiceTypeClient } from "../../../types/services";
import { RoomConsumesConfigurationParams } from "../../../types/services-configuration";
import { RoomConsumes1Data } from "../../../types/services-data";
import { GenericInstanceAlertClient, GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceHistoricClient } from "./generics";

export class RoomConsumesConfigClient extends GenericInstanceConfigClient<RoomConsumesConfigurationParams> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomConsumes_1", robotcloudApi);
  }
}

export class RoomConsumesDataClient extends GenericInstanceDataClient<RoomConsumes1Data> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomConsumes_1", robotcloudApi);
  }
}

export class RoomConsumesAlertClient extends GenericInstanceAlertClient<RoomConsumes1AlertEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomConsumes_1", robotcloudApi);
  }
}

export class RoomConsumesHistoricClient extends GenericInstanceHistoricClient<RoomConsumes1Data> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomConsumes_1", robotcloudApi);
  }
}

export class RoomConsumesClient implements ServiceTypeClient<RoomConsumes1Data, RoomConsumes1AlertEventValue, RoomConsumesConfigurationParams> {
  private _configurationClient: RoomConsumesConfigClient;
  private _dataClient: RoomConsumesDataClient;
  private _alertClient: RoomConsumesAlertClient;
  private _historicClient: RoomConsumesHistoricClient;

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
    this._configurationClient = new RoomConsumesConfigClient(robotcloudApi);
    this._dataClient = new RoomConsumesDataClient(robotcloudApi);
    this._alertClient = new RoomConsumesAlertClient(robotcloudApi);
    this._historicClient = new RoomConsumesHistoricClient(robotcloudApi);
  }
}


export const roomConsumesClient = new RoomConsumesClient();

