import type { AxiosInstance } from "axios";
import {
  AirHandlingUnit1AlertEventValue,
  AirHandlingUnit1DataEventValue,
  ServiceTypeClient
} from "../../../types/services";
import { AirHandlingUnitConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceAlertClient, GenericInstanceHistoricClient } from "./generics";


export class AirHandlingUnitConfigClient extends GenericInstanceConfigClient<AirHandlingUnitConfigurationParams> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("AirHandlingUnit_1", robotcloudApi);
  }
}

export class AirHandlingUnitDataClient extends GenericInstanceDataClient<AirHandlingUnit1DataEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("AirHandlingUnit_1", robotcloudApi);
  }
}

export class AirHandlingUnitAlertClient extends GenericInstanceAlertClient<AirHandlingUnit1AlertEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("AirHandlingUnit_1", robotcloudApi);
  }
}

export class AirHandlingUnitHistoricClient extends GenericInstanceHistoricClient<AirHandlingUnit1DataEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("AirHandlingUnit_1", robotcloudApi);
  }
}

export class AirHandlingUnitClient implements
  ServiceTypeClient<AirHandlingUnit1DataEventValue, AirHandlingUnit1AlertEventValue, AirHandlingUnitConfigurationParams> {
  private _configurationClient: AirHandlingUnitConfigClient;
  private _dataClient: AirHandlingUnitDataClient;
  private _alertClient: AirHandlingUnitAlertClient;
  private _historicClient: AirHandlingUnitHistoricClient;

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
    this._configurationClient = new AirHandlingUnitConfigClient(robotcloudApi);
    this._dataClient = new AirHandlingUnitDataClient(robotcloudApi);
    this._alertClient = new AirHandlingUnitAlertClient(robotcloudApi);
    this._historicClient = new AirHandlingUnitHistoricClient(robotcloudApi);
  }
}

export const airHandlingUnitClient = new AirHandlingUnitClient();

