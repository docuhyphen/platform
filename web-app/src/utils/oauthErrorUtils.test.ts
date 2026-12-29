import {describe, expect, it} from "vitest";
import {resolveOAuthErrorMessage} from "./oauthErrorUtils.ts";

describe("resolveOAuthErrorMessage", () =>
{
    it("tells a person with an existing account to sign in before linking", () =>
    {
        const message = resolveOAuthErrorMessage("OAUTH_ACCOUNT_LINK_REQUIRED");

        expect(message).toContain("Sign in the way you usually do");
        expect(message).toContain("Settings > Personal > Linked accounts");
    });
});
