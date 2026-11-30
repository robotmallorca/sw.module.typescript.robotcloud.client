import type { AxiosResponse } from "axios";

import type { AxiosInstance } from "axios";
import defaultRobotcloudApi from "robotCloudApi";
import {
  RobotCloudNamedItem,
  RobotCloudServiceType,
  RobotCloudDelete
} from "../../../types/RobotCloudClient";
import {
  RobotCloudServiceInstance,
  CreateServiceInstance
} from "../../../types/ServiceInstance";
import {
  RobotCloudLocationDetails,
  RobotCloudLocationModify,
  RobotCloudLocationCreate
} from "../../../types/ProjectLocation";
import { LocationServiceInstancesRequestParams, ProjectLocationsRequestParams } from "../../../types/request-params";

export class LocationsClient {
  constructor(private readonly robotcloudApi: AxiosInstance = defaultRobotcloudApi) {}


  getAll = (
    prjId: string,
    params?: ProjectLocationsRequestParams
  ): Promise<AxiosResponse<RobotCloudNamedItem[]>> => {
    return this.robotcloudApi.get<RobotCloudNamedItem[]>(
      `projects/${prjId}/locations`,
      {
        params,
      }
    );
  };

  post = (
    prjId: string,
    params?: ProjectLocationsRequestParams
  ): Promise<AxiosResponse<RobotCloudLocationCreate[]>> => {
    return this.robotcloudApi.post<RobotCloudLocationCreate[]>(
      `projects/${prjId}/locations`,
      {
        params,
      }
    );
  };

  get = (
    locationId: string
  ): Promise<AxiosResponse<RobotCloudLocationDetails>> => {
    return this.robotcloudApi.get<RobotCloudLocationDetails>(
      `locations/${locationId}`,
      {}
    );
  };

  put = (
    locationId: string
  ): Promise<AxiosResponse<RobotCloudLocationModify>> => {
    return this.robotcloudApi.put<RobotCloudLocationModify>(
      `locations/${locationId}`,
      {}
    );
  };

  delete = (
    locationId: string
  ): Promise<AxiosResponse<RobotCloudDelete>> => {
    return this.robotcloudApi.delete<RobotCloudDelete>(
      `locations/${locationId}`,
      {}
    );
  };

  getLocationServiceInstances = (
    prjId: string,
    locId: string,
    service_type: RobotCloudServiceType,
    params?: LocationServiceInstancesRequestParams
  ): Promise<AxiosResponse<RobotCloudServiceInstance[]>> => {
    return this.robotcloudApi.get<RobotCloudServiceInstance[]>(
      `projects/${prjId}/locations/${locId}/services/${service_type}/instances`,
      {
        params,
      }
    );
  };

  postLocationServiceInstances = (
    prjId: string,
    locId: string,
    service_type: RobotCloudServiceType,
    params?: LocationServiceInstancesRequestParams
  ): Promise<AxiosResponse<CreateServiceInstance[]>> => {
    return this.robotcloudApi.post<CreateServiceInstance[]>(
      `projects/${prjId}/locations/${locId}/services/${service_type}/instances`,
      {
        params,
      }
    );
  };
}

export const locationsClient = new LocationsClient();
