import type { AxiosAdapter, AxiosInstance, InternalAxiosRequestConfig } from "axios";
import {
  createRobotCloudClient,
  clientConfig,
  robotcloudApi,
  projectsClient,
  roomClimeClient,
  tagsHelper,
  tagsClient,
} from "index";
import { needRenew } from "helpers/robotCloudToken";
import { TagsHelper } from "helpers/tags";

interface SentRequest {
  url?: string;
  baseURL?: string;
  authorization?: string;
}

/** Replaces the network layer of an axios instance with a recording stub. */
function stubAdapter(api: AxiosInstance, delayMs = 0, data: unknown = []) {
  const sent: SentRequest[] = [];
  const adapter: AxiosAdapter = async (config: InternalAxiosRequestConfig) => {
    if (delayMs) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
    sent.push({
      url: config.url,
      baseURL: config.baseURL,
      authorization: config.headers.get("authorization") as string | undefined,
    });
    return { data, status: 200, statusText: "OK", headers: {}, config };
  };
  api.defaults.adapter = adapter;
  return sent;
}

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("createRobotCloudClient", () => {
  it("sends the token of each client when called concurrently", async () => {
    const a = createRobotCloudClient({
      baseURL: "http://a.test/",
      // Slow token provider: with a shared promise the other client would reuse its token
      getToken: async () => {
        await delay(20);
        return "token-a";
      },
    });
    const b = createRobotCloudClient({
      baseURL: "http://b.test/",
      getToken: () => "token-b",
    });
    const sentA = stubAdapter(a.api);
    const sentB = stubAdapter(b.api);

    await Promise.all([
      a.projectsClient.getProjects(),
      b.projectsClient.getProjects(),
      a.roomClimeClient.data.getAll("prj-1"),
      b.roomClimeClient.data.getAll("prj-1"),
      b.locationsClient.getAll("prj-1"),
      a.alertsClient.getAvailableAlerts("prj-1"),
    ]);

    expect(sentA.length).toBe(3);
    expect(sentB.length).toBe(3);
    expect(sentA.every((r) => r.authorization === "Bearer token-a")).toBe(true);
    expect(sentB.every((r) => r.authorization === "Bearer token-b")).toBe(true);
  });

  it("calls getToken on every request", async () => {
    let n = 0;
    const c = createRobotCloudClient({
      baseURL: "http://c.test/",
      getToken: () => `token-${++n}`,
    });
    const sent = stubAdapter(c.api);

    await c.projectsClient.getProjects();
    await c.projectsClient.getProjects();

    expect(sent.map((r) => r.authorization)).toEqual(["Bearer token-1", "Bearer token-2"]);
  });

  it("does not set the Authorization header when the token is empty", async () => {
    const c = createRobotCloudClient({ baseURL: "http://c.test/", getToken: () => "" });
    const sent = stubAdapter(c.api);

    await c.projectsClient.getProjects();

    expect(sent[0].authorization).toBeUndefined();
  });

  it("uses its own baseURL and timeout", async () => {
    const a = createRobotCloudClient({ baseURL: "http://a.test/api/", getToken: () => "a", timeout: 1234 });
    const b = createRobotCloudClient({ baseURL: "http://b.test/api/", getToken: () => "b" });
    const sentA = stubAdapter(a.api);
    const sentB = stubAdapter(b.api);

    await Promise.all([a.projectsClient.getProjects(), b.projectsClient.getProjects()]);

    expect(sentA[0].baseURL).toBe("http://a.test/api/");
    expect(sentB[0].baseURL).toBe("http://b.test/api/");
    expect(a.api.defaults.timeout).toBe(1234);
    expect(b.api.defaults.timeout).toBeFalsy();
    expect(a.api).not.toBe(b.api);
    expect(a.api).not.toBe(robotcloudApi);
  });

  it("binds every client to its own instance and exposes the same names as the global ones", () => {
    const c = createRobotCloudClient({ baseURL: "http://c.test/", getToken: () => "t" });

    expect(Object.keys(c).sort()).toEqual(
      [
        "api",
        "projectsClient",
        "locationsClient",
        "classifiersClient",
        "tagsClient",
        "serviceInstancesClient",
        "subsystemsClient",
        "devicesClient",
        "alertsClient",
        "usersClient",
        "organizationsClient",
        "applicationsClient",
        "loginClient",
        "roomClimeClient",
        "roomGuestStatusClient",
        "airQualityClient",
        "roomConsumesClient",
        "roomGroupingClient",
        "tagsHelper",
      ].sort(),
    );
    expect(c.projectsClient).not.toBe(projectsClient);
    expect(c.roomClimeClient).not.toBe(roomClimeClient);
    expect(c.tagsHelper).not.toBe(tagsHelper);
  });

  it("tagsHelper uses the tags client of its own instance", async () => {
    const a = createRobotCloudClient({ baseURL: "http://a.test/", getToken: () => "token-a" });
    const sent = stubAdapter(a.api, 0, []);

    await a.tagsHelper.getTagsChildren("prj-1");

    expect(sent.length).toBe(1);
    expect(sent[0].baseURL).toBe("http://a.test/");
    expect(sent[0].authorization).toBe("Bearer token-a");
  });

  it("does not touch the global config nor the global axios instance", async () => {
    const before = {
      baseUrl: clientConfig.baseUrl,
      globalBaseURL: robotcloudApi.defaults.baseURL,
      checkToken: clientConfig.checkToken,
      interceptors: (robotcloudApi.interceptors.request as any).handlers.length,
    };

    const c = createRobotCloudClient({ baseURL: "http://c.test/", getToken: () => "t" });
    stubAdapter(c.api);
    await c.projectsClient.getProjects();

    expect(clientConfig.baseUrl).toBe(before.baseUrl);
    expect(robotcloudApi.defaults.baseURL).toBe(before.globalBaseURL);
    expect(clientConfig.checkToken).toBe(before.checkToken);
    expect((robotcloudApi.interceptors.request as any).handlers.length).toBe(before.interceptors);
  });
});

describe("global exports (backwards compatibility)", () => {
  const checkToken = jest.fn(async () => "global-token");

  beforeAll(() => {
    clientConfig.baseURL = "http://global.test/";
    clientConfig.checkToken = checkToken;
  });

  it("projectsClient and service clients use the global instance, baseURL and checkToken", async () => {
    const sent = stubAdapter(robotcloudApi);

    await projectsClient.getProjects();
    await roomClimeClient.data.getAll("prj-1");
    await roomClimeClient.configuration.get("prj-1", "inst-1");

    expect(sent.length).toBe(3);
    expect(sent.every((r) => r.baseURL === "http://global.test/")).toBe(true);
    expect(sent.every((r) => r.authorization === "Bearer global-token")).toBe(true);
    expect(sent[1].url).toBe("/projects/prj-1/services/RoomClime_1/data");
    expect(checkToken).toHaveBeenCalled();
  });

  it("tagsHelper still works with the default tags client", async () => {
    const sent = stubAdapter(robotcloudApi, 0, []);

    await tagsHelper.getTagsChildren("prj-1");

    expect(sent[0].url).toBe("projects/prj-1/tags");
    expect(new TagsHelper()).toBeInstanceOf(TagsHelper);
    expect(tagsClient).toBeDefined();
  });

  it("a client built with an explicit instance does not use the global one", async () => {
    const globalSent = stubAdapter(robotcloudApi);
    const c = createRobotCloudClient({ baseURL: "http://other.test/", getToken: () => "x" });
    stubAdapter(c.api);

    await c.projectsClient.getProjects();

    expect(globalSent.length).toBe(0);
  });
});

describe("needRenew minutes parameter", () => {
  const payload = (minutesFromNow: number) =>
    ({ exp: (Date.now() + minutesFromNow * 60_000) / 1000, sub: "", org: "" }) as any;

  it("uses the explicit minutes when given", () => {
    clientConfig.tokenMinutesBeforeExpirationRenew = 20;
    expect(needRenew(payload(10), 5)).toBe(false);
    expect(needRenew(payload(10), 15)).toBe(true);
  });

  it("falls back to clientConfig when omitted", () => {
    clientConfig.tokenMinutesBeforeExpirationRenew = 20;
    expect(needRenew(payload(10))).toBe(true);
    clientConfig.tokenMinutesBeforeExpirationRenew = 5;
    expect(needRenew(payload(10))).toBe(false);
  });
});
