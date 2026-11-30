import axios from "axios";

import { ClassifiersClient } from "client/projects/classifiers";
import { DevicesClient } from "client/projects/devices";
import { LocationsClient } from "client/projects/locations";
import { ProjectsClient } from "client/projects/projects";
import { ServiceInstancesClient } from "client/projects/service-instances";
import { SubsystemsClient } from "client/projects/subsystems";
import { TagsClient } from "client/projects/tags";
import { AlertsClientImpl } from "client/alerts";
import { ApplicationsClient } from "client/applications";
import { LoginClientImpl } from "client/login";
import { OrganizationsClient } from "client/organizations";
import { UsersClient } from "client/users";
import { RoomClimeClient } from "client/services/room-clime-1";
import { RoomGuestStatusClient } from "client/services/room-guest-status-1";
import { AirQualityClient } from "client/services/air-quality-1";
import { RoomConsumesClient } from "client/services/room-consumes-1";
import { RoomGroupingClient } from "client/services/room-grouping-1";
import { TagsHelper } from "helpers/tags";
import type { AlertsClient } from "../types/alerts";

export interface CreateRobotCloudClientOptions {
  /** RobotCloud API base URL. */
  baseURL: string;
  /**
   * Returns the access token used to authenticate each request. It is called
   * before every request made by the returned clients, so it can renew the
   * token if needed. If it returns an empty value no `Authorization` header is set.
   */
  getToken: () => string | Promise<string>;
  /** Request timeout in milliseconds (axios default: no timeout). */
  timeout?: number;
}

/**
 * Creates a fully isolated set of RobotCloud clients bound to their own axios
 * instance (own base URL and own token provider).
 *
 * Nothing is shared with the global clients (`robotcloudApi`, `clientConfig`,
 * ...), so it is safe to create one per request/user on a server.
 */
export function createRobotCloudClient(options: CreateRobotCloudClientOptions) {
  const api = axios.create({
    baseURL: options.baseURL,
    timeout: options.timeout,
  });

  api.interceptors.request.use(async (config) => {
    const token = await options.getToken();
    if (token) {
      config.headers.authorization = `Bearer ${token}`;
    }
    return config;
  });

  const tagsClient = new TagsClient(api);
  const alertsClient: AlertsClient = new AlertsClientImpl(api);

  return {
    api,

    projectsClient: new ProjectsClient(api),
    locationsClient: new LocationsClient(api),
    classifiersClient: new ClassifiersClient(api),
    tagsClient,
    serviceInstancesClient: new ServiceInstancesClient(api),
    subsystemsClient: new SubsystemsClient(api),
    devicesClient: new DevicesClient(api),

    alertsClient,
    usersClient: new UsersClient(api),
    organizationsClient: new OrganizationsClient(api),
    applicationsClient: new ApplicationsClient(api),
    loginClient: new LoginClientImpl(api),

    roomClimeClient: new RoomClimeClient(api),
    roomGuestStatusClient: new RoomGuestStatusClient(api),
    airQualityClient: new AirQualityClient(api),
    roomConsumesClient: new RoomConsumesClient(api),
    roomGroupingClient: new RoomGroupingClient(api),

    tagsHelper: new TagsHelper(tagsClient),
  };
}

export type RobotCloudClient = ReturnType<typeof createRobotCloudClient>;
