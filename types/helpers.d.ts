import { AppAccessLevel, ProjectAccessLevel, RobotCloudProjectDetails } from "./RobotCloudClient";

/** Minimal client shape needed by the permissions helper (e.g. `projectsClient` of a `createRobotCloudClient` result). */
export interface ProjectDetailsClient {
    getProjectDetails(prjId: string): Promise<{ data: RobotCloudProjectDetails }>;
}

export interface RobotCloudPermissionsHelper {
    /** @param client Optional projects client to use (defaults to the global `projectsClient`). */
    checkProjectAccess(prjId: string, required_project_access: ProjectAccessLevel, client?: ProjectDetailsClient): Promise<boolean>;
    hasAccessLevel(project: RobotCloudProjectDetails, required_project_access: ProjectAccessLevel): boolean;
    hasAppAccessLevel(project: RobotCloudProjectDetails, required_application_access: AppAccessLevel): boolean;
}
