import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import type { Express, Request, Response } from "express";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { sdk } from "./sdk";
import type { InsertUser } from "../../drizzle/schema";


function getQueryParam(req: Request, key: string): string | undefined {
  const value = req.query[key];
  return typeof value === "string" ? value : undefined;
}

export function registerOAuthRoutes(app: Express) {
  app.get("/api/oauth/callback", async (req: Request, res: Response) => {
    const code = getQueryParam(req, "code");
    const state = getQueryParam(req, "state");

    if (!code || !state) {
      console.error("[OAuth] Missing code or state parameter");
      res.status(400).json({ error: "code and state are required" });
      return;
    }

    try {
      console.log("[OAuth] Callback started with code:", code.substring(0, 20) + "...");
      
      const tokenResponse = await sdk.exchangeCodeForToken(code, state);
      console.log("[OAuth] Token exchange successful");
      
      const userInfo = await sdk.getUserInfo(tokenResponse.accessToken);
      console.log("[OAuth] User info retrieved:", userInfo.openId);

      if (!userInfo.openId) {
        console.error("[OAuth] openId missing from user info");
        res.status(400).json({ error: "openId missing from user info" });
        return;
      }

      // Ensure user exists in database
      try {
        const userData: InsertUser = {
          openId: userInfo.openId,
          email: userInfo.email || "user@cwsmantap.local",
          name: userInfo.name || null,
          loginMethod: userInfo.loginMethod || "oauth",
        };
        await db.upsertUser(userData);
        console.log("[OAuth] User upserted successfully");
      } catch (dbError) {
        console.error("[OAuth] Failed to upsert user:", dbError);
        // Continue anyway - session can still be created
      }

      const sessionToken = await sdk.createSessionToken(userInfo.openId, {
        name: userInfo.name || "",
        expiresInMs: ONE_YEAR_MS,
      });
      console.log("[OAuth] Session token created");

      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
      console.log("[OAuth] Session cookie set");

      // Get user info to determine redirect path based on role
      const user = await db.getUserByOpenId(userInfo.openId);
      let redirectPath = "/";
      
      if (user) {
        if (user.role === "seller") {
          redirectPath = "/seller-dashboard";
        } else if (user.role === "admin") {
          redirectPath = "/admin";
        }
        console.log("[OAuth] Redirecting", user.name || "user", "to", redirectPath);
      } else {
        console.log("[OAuth] User not found in DB, redirecting to home");
      }

      res.redirect(302, redirectPath);
    } catch (error) {
      console.error("[OAuth] Callback failed:", error instanceof Error ? error.message : error);
      if (error instanceof Error) {
        console.error("[OAuth] Stack:", error.stack);
      }
      res.status(500).json({ error: "OAuth callback failed" });
    }
  });
}
