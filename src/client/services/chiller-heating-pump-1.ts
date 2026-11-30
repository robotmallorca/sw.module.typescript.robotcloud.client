import type { AxiosInstance } from "axios";
import {
  ChillerHeatingPump1AlertEventValue,
  ChillerHeatingPump1DataEventValue,
  ServiceTypeClient
} from "../../../types/services";
import { ChillerHeatingPumpConfigurationParams } from "../../../types/services-configuration";
import { GenericInstanceConfigClient, GenericInstanceDataClient, GenericInstanceAlertClient, GenericInstanceHistoricClient } from "./generics";


export class ChillerHeatingPumpConfigClient extends GenericInstanceConfigClient<ChillerHeatingPumpConfigurationParams> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("ChillerHeatingPump_1", robotcloudApi);
  }
}

export class ChillerHeatingPumpDataClient extends GenericInstanceDataClient<ChillerHeatingPump1DataEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("ChillerHeatingPump_1", robotcloudApi);
  }
}

export class ChillerHeatingPumpAlertClient extends GenericInstanceAlertClient<ChillerHeatingPump1AlertEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("ChillerHeatingPump_1", robotcloudApi);
  }
}

export class ChillerHeatingPumpHistoricClient extends GenericInstanceHistoricClient<ChillerHeatingPump1DataEventValue> {
  constructor(robotcloudApi?: AxiosInstance) {
    super("ChillerHeatingPump_1", robotcloudApi);
  }
}

export class ChillerHeatingPumpClient implements ServiceTypeClient<ChillerHeatingPump1DataEventValue, ChillerHeatingPump1AlertEventValue, ChillerHeatingPumpConfigurationParams> {
  private _configurationClient: ChillerHeatingPumpConfigClient;
  private _dataClient: ChillerHeatingPumpDataClient;
  private _alertClient: ChillerHeatingPumpAlertClient;
  private _historicClient: ChillerHeatingPumpHistoricClient;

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
    this._configurationClient = new ChillerHeatingPumpConfigClient(robotcloudApi);
    this._dataClient = new ChillerHeatingPumpDataClient(robotcloudApi);
    this._alertClient = new ChillerHeatingPumpAlertClient(robotcloudApi);
    this._historicClient = new ChillerHeatingPumpHistoricClient(robotcloudApi);
  }
}

export const chillerHeatingPumpClient = new ChillerHeatingPumpClient();

