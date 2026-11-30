import type { AxiosInstance } from "axios";
import {
  CoolHeatCons1AlertEventValue,
  CoolHeatCons1DataEventValue,
  HistoricAggregateFunction,
  ServiceDataMeasurement,
} from "../../../types/services";
import { CoolHeatConsConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceAlertClient, GenericInstanceHistoricClient } from "./generics";


export class CoolHeatConsConfigClient extends GenericInstanceConfigClient<CoolHeatConsConfigurationParams> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("CoolHeatCons_1", robotcloudApi);
  }
}

export class CoolHeatConsDataClient extends GenericInstanceDataClient<CoolHeatCons1DataEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("CoolHeatCons_1", robotcloudApi);
  }
}

export class CoolHeatConsAlertClient extends GenericInstanceAlertClient<CoolHeatCons1AlertEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("CoolHeatCons_1", robotcloudApi);
  }
}

export class CoolHeatConsHistoricClient extends GenericInstanceHistoricClient<CoolHeatCons1DataEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("CoolHeatCons_1", robotcloudApi);
  }
}

export class CoolHeatConsClient  {
  private _configurationClient: CoolHeatConsConfigClient;
  private _dataClient: CoolHeatConsDataClient;
  private _alertClient: CoolHeatConsAlertClient;
  private _historicClient: CoolHeatConsHistoricClient;

  get configuration() {
    return this._configurationClient;
  }
  get data() {
    return this._dataClient;
  }
  get alert() {
    return this._alertClient;
  } 
  get historic() {
    return this._historicClient;
  }

  constructor(robotcloudApi?: AxiosInstance) {
    this._configurationClient = new CoolHeatConsConfigClient(robotcloudApi);
    this._dataClient = new CoolHeatConsDataClient(robotcloudApi);
    this._alertClient = new CoolHeatConsAlertClient(robotcloudApi);
    this._historicClient = new CoolHeatConsHistoricClient(robotcloudApi);
  }
}

export const coolHeatConsClient = new CoolHeatConsClient();

