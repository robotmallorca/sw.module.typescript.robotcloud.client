import type { AxiosResponse } from "axios";

import { useLogger } from "utils/logger";
import type { AxiosInstance } from "axios";
import defaultRobotcloudApi from "robotCloudApi";
import { 
  RobotCloudDeviceDetails, 
  RobotCloudNamedItem,
  RobotCloudRobotCloudDeviceCreate,
  RobotCloudRobotCloudDeviceModify,
  RobotCloudDelete,
  RobotCloudDeviceConfiguration
} from "../../../types/RobotCloudClient";

const logger = useLogger("devices-client");

export class DevicesClient {
  constructor(private readonly robotcloudApi: AxiosInstance = defaultRobotcloudApi) {}

  getProjectDevices = (
    projectId: string
  ): Promise<AxiosResponse<RobotCloudNamedItem[]>> => {
    return this.robotcloudApi.get<RobotCloudNamedItem[]>(`projects/${projectId}/devices`);
  };

  getProjectDevicesLocation = (
    locationId: string
  ): Promise<AxiosResponse<RobotCloudNamedItem[]>> => {
    return this.robotcloudApi.get<RobotCloudNamedItem[]>(`locations/${locationId}/devices`);
  };

  postProjectDeviceLocation = (
    locationId: string
  ): Promise<AxiosResponse<RobotCloudRobotCloudDeviceCreate>> => {
    return this.robotcloudApi.post<RobotCloudRobotCloudDeviceCreate>(`locations/${locationId}/devices`);
  };

  getDeviceDetails = (
    deviceId: string
  ): Promise<AxiosResponse<RobotCloudDeviceDetails>> => {
    return this.robotcloudApi.get<RobotCloudDeviceDetails>(`devices/${deviceId}`);
  };

  putDeviceDetails = (
    deviceId: string
  ): Promise<AxiosResponse<RobotCloudRobotCloudDeviceModify>> => {
    return this.robotcloudApi.put<RobotCloudRobotCloudDeviceModify>(`devices/${deviceId}`);
  };

  deleteDevice = (
    deviceId: string
  ): Promise<AxiosResponse<RobotCloudDelete>> => {
    return this.robotcloudApi.delete<RobotCloudDelete>(`devices/${deviceId}`);
  };

  getDeviceConfiguration = (
    deviceId: string
  ): Promise<AxiosResponse<RobotCloudDeviceConfiguration>> => {
    return this.robotcloudApi.get<RobotCloudDeviceConfiguration>(`devices/${deviceId}/compatibleconfigurationtypes`);
  };
}

export const devicesClient = new DevicesClient();
