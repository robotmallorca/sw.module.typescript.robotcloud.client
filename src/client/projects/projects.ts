import type { AxiosResponse } from "axios";

import type { AxiosInstance } from "axios";
import defaultRobotcloudApi from "robotCloudApi";
import {
  RobotCloudProject,
  RobotCloudPutProject,
  RobotCloudProjectDetails,
  RobotCloudServiceTypeDetails,
  RobotCloudDelete,
  RobotCloudProjectUsers,
  RobotCloudProjectInstances,
  RobotCloudProjectApplications,
  RobotCloudApplicationEnable,
  RobotCloudCreateProject
} from "../../../types/RobotCloudClient";
import {
  ProjectDetailsRequestParams,
  ProjectsRequestParams,
  SubsystemRequestParams,
} from "../../../types/request-params";

export class ProjectsClient {
  constructor(private readonly robotcloudApi: AxiosInstance = defaultRobotcloudApi) {}


  getOrganizationProjects = (
    organizationId: string
  ): Promise<AxiosResponse<RobotCloudProject[]>> => {
    return this.robotcloudApi.get<RobotCloudProject[]>(
      `organizations/${organizationId}/projects`
    );
  };

  postOrganizationProjects = (
    organizationId: string
  ): Promise<AxiosResponse<RobotCloudCreateProject>> => {
    return this.robotcloudApi.post<RobotCloudCreateProject>(
      `organizations/${organizationId}/projects`
    );
  };

  getProjects = (
    params?: ProjectsRequestParams
  ): Promise<AxiosResponse<RobotCloudProject[]>> => {
    return this.robotcloudApi.get<RobotCloudProject[]>("projects", {
      params,
    });
  };

  getProjectDetails = (
    prjId: string,
    params?: ProjectDetailsRequestParams
  ): Promise<AxiosResponse<RobotCloudProjectDetails>> => {
    return this.robotcloudApi.get<RobotCloudProjectDetails>(`projects/${prjId}`, {
      params,
    });
  };

  putProjectDetails = (
    prjId: string,
    params?: ProjectDetailsRequestParams
  ): Promise<AxiosResponse<RobotCloudPutProject>> => {
    return this.robotcloudApi.put<RobotCloudPutProject>(`projects/${prjId}`, {
      params,
    });
  };

  deleteProject = (
    prjId: string,
    params?: ProjectDetailsRequestParams
  ): Promise<AxiosResponse<RobotCloudDelete>> => {
    return this.robotcloudApi.delete<RobotCloudDelete>(`projects/${prjId}`, {
      params,
    });
  };

  getProjectUsers = (
    prjId: string,
    params?: ProjectDetailsRequestParams
  ): Promise<AxiosResponse<RobotCloudProjectUsers>> => {
    return this.robotcloudApi.get<RobotCloudProjectUsers>(`projects/${prjId}/users`, {
      params,
    });
  };

  getProjectApplications = (
    prjId: string,
    params?: ProjectDetailsRequestParams
  ): Promise<AxiosResponse<RobotCloudProjectApplications[]>> => {
    return this.robotcloudApi.get<RobotCloudProjectApplications[]>(`projects/${prjId}/applications`, {
      params,
    });
  };

  getProjectApplication = (
    prjId: string,
    appId: string
  ): Promise<AxiosResponse<RobotCloudProjectApplications>> => {
    return this.robotcloudApi.get<RobotCloudProjectApplications>(`projects/${prjId}/applications/${appId}`,
      {}
    );
  };

  putProjectApplication = (
    prjId: string,
    appId: string
  ): Promise<AxiosResponse<RobotCloudApplicationEnable>> => {
    return this.robotcloudApi.put<RobotCloudApplicationEnable>(`projects/${prjId}/applications/${appId}`,
      {}
    );
  };

  getProjectInstances = (
    prjId: string,
    params?: ProjectDetailsRequestParams
  ): Promise<AxiosResponse<RobotCloudProjectInstances[]>> => {
    return this.robotcloudApi.get<RobotCloudProjectInstances[]>(
      `projects/${prjId}/instances`,
      {
        params,
      }
    );
  };

  getProjectServiceTypes = (
    prjId: string,
    params?: ProjectDetailsRequestParams
  ): Promise<AxiosResponse<RobotCloudServiceTypeDetails[]>> => {
    return this.robotcloudApi.get<RobotCloudServiceTypeDetails[]>(
      `projects/${prjId}/services`,
      {
        params,
      }
    );
  };

}
export const projectsClient = new ProjectsClient();

