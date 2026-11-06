import {describe, expect, it} from "vitest";
import {WorkflowTriggerEventDto} from "../../../../models/models.tsx";
import {offeredTriggers, offersInformationRequestTriggers} from "../workflowTriggerOffer.ts";

const trigger = (
    eventName: string,
    subjectResourceType: "EXCHANGE" | "INFORMATION_REQUEST",
): WorkflowTriggerEventDto => ({
    eventName,
    subjectFields: [],
    isActive: true,
    subjectResourceType,
    subjectSchemaVersion: 1,
});

const exchangeStarted = trigger("exchange.started", "EXCHANGE");
const requestSubmitted = trigger("request.submitted", "INFORMATION_REQUEST");
const requestClosed = trigger("request.closed", "INFORMATION_REQUEST");
const catalog = [exchangeStarted, requestSubmitted, requestClosed];

describe("offeredTriggers", () =>
{
    it("offers every trigger while the owner has Information Requests", () =>
    {
        expect(offeredTriggers(catalog, "", true)).toEqual(catalog);
    });

    it("leaves Information Request triggers out while the owner has them turned off", () =>
    {
        expect(offeredTriggers(catalog, "", false)).toEqual([exchangeStarted]);
    });

    it("keeps the trigger a saved workflow already uses so the workflow still reads correctly", () =>
    {
        expect(offeredTriggers(catalog, "request.closed", false)).toEqual([exchangeStarted, requestClosed]);
    });
});

describe("offersInformationRequestTriggers", () =>
{
    it("follows the owner's capability except for platform templates, which have no owner plan", () =>
    {
        expect(offersInformationRequestTriggers("ORG", false)).toBe(false);
        expect(offersInformationRequestTriggers("PERSONAL", false)).toBe(false);
        expect(offersInformationRequestTriggers("ORG", true)).toBe(true);
        expect(offersInformationRequestTriggers("APP", false)).toBe(true);
    });
});
