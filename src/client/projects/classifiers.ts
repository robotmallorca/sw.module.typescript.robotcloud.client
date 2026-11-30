import type { AxiosResponse } from "axios";

import { useLogger } from "utils/logger";
import type { AxiosInstance } from "axios";
import defaultRobotcloudApi from "robotCloudApi";
import {
  Classifier,
  ClassifierDetails,
  ClassifierCreate,
  ClassifierModify
} from "../../../types/ProjectClassifer";
import {
  RobotCloudDelete
} from "../../../types/RobotCloudClient";
import { ProjectClassifiersRequestParams } from "../../../types/request-params";

const logger = useLogger("classifiers-client");

export class ClassifiersClient {
  constructor(private readonly robotcloudApi: AxiosInstance = defaultRobotcloudApi) {}

  getProjectClassifiers = (
    prjId: string,
    params?: ProjectClassifiersRequestParams
  ): Promise<AxiosResponse<Classifier[]>> => {
    logger.info(`Get project ${prjId} classifiers`);
    return this.robotcloudApi.get<Classifier[]>(`projects/${prjId}/classifiers`, {
      params,
    });
  };

  getClassifier = (
    classifierId: string
  ): Promise<AxiosResponse<ClassifierDetails>> => {
    return this.robotcloudApi.get<ClassifierDetails>(
      `classifiers/${classifierId}`,
      {}
    );
  };

  putClassifier = (
    classifierId: string
  ): Promise<AxiosResponse<ClassifierModify>> => {
    return this.robotcloudApi.put<ClassifierModify>(
      `classifiers/${classifierId}`,
      {}
    );
  };

  postClassifier = (
    classifierId: string
  ): Promise<AxiosResponse<ClassifierCreate>> => {
    return this.robotcloudApi.post<ClassifierCreate>(
      `classifiers/${classifierId}`,
      {}
    );
  };

  deleteClassifier = (
    classifierId: string
  ): Promise<AxiosResponse<RobotCloudDelete>> => {
    return this.robotcloudApi.delete<RobotCloudDelete>(
      `classifiers/${classifierId}`,
      {}
    );
  };
}

export const classifiersClient = new ClassifiersClient();
