import type { AxiosInstance } from "axios";
import {
  RoomGrouping1DataEventValue
} from "../../../types/services-data";
import { GenericInstanceAlertClient, GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceHistoricClient } from "./generics";
import { RoomGroupingConfigurationParams } from "../../../types/services-configuration";
import { ServiceTypeClient } from "../../../types/services";

export class RoomGroupingConfigClient extends GenericInstanceConfigClient<RoomGroupingConfigurationParams> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomGrouping_1", robotcloudApi);
  }
}

export class RoomGroupingDataClient extends GenericInstanceDataClient<RoomGrouping1DataEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomGrouping_1", robotcloudApi);
  }
}

export class RoomGroupingAlertClient extends GenericInstanceAlertClient<{}> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomGrouping_1", robotcloudApi);
  }
}

export class RoomGroupingHistoricClient extends GenericInstanceHistoricClient<RoomGrouping1DataEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("RoomGrouping_1", robotcloudApi);
  }
}

export class RoomGroupingClient implements ServiceTypeClient<RoomGrouping1DataEventValue, {}, RoomGroupingConfigurationParams> {
  private _configurationClient: RoomGroupingConfigClient;
  private _dataClient: RoomGroupingDataClient;
  private _alertClient: RoomGroupingAlertClient;
  private _historicClient: RoomGroupingHistoricClient;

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
    this._configurationClient = new RoomGroupingConfigClient(robotcloudApi);
    this._dataClient = new RoomGroupingDataClient(robotcloudApi);
    this._alertClient = new RoomGroupingAlertClient(robotcloudApi);
    this._historicClient = new RoomGroupingHistoricClient(robotcloudApi);
  }
}

export const roomGroupingClient = new RoomGroupingClient();

