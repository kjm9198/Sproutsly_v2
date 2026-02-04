/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as admin from "../admin.js";
import type * as adminSetup from "../adminSetup.js";
import type * as auth from "../auth.js";
import type * as bootstrap from "../bootstrap.js";
import type * as functions from "../functions.js";
import type * as game from "../game.js";
import type * as http from "../http.js";
import type * as internal_ from "../internal.js";
import type * as securityUtils from "../securityUtils.js";
import type * as seedContent from "../seedContent.js";
import type * as seedCourses from "../seedCourses.js";
import type * as seedPythonCurriculum from "../seedPythonCurriculum.js";
import type * as subscriptions from "../subscriptions.js";
import type * as typewriter from "../typewriter.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  admin: typeof admin;
  adminSetup: typeof adminSetup;
  auth: typeof auth;
  bootstrap: typeof bootstrap;
  functions: typeof functions;
  game: typeof game;
  http: typeof http;
  internal: typeof internal_;
  securityUtils: typeof securityUtils;
  seedContent: typeof seedContent;
  seedCourses: typeof seedCourses;
  seedPythonCurriculum: typeof seedPythonCurriculum;
  subscriptions: typeof subscriptions;
  typewriter: typeof typewriter;
  users: typeof users;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
