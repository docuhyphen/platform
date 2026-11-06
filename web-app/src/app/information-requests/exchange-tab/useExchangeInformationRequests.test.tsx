/** @vitest-environment jsdom */
import {act, renderHook, waitFor} from "@testing-library/react";
import {beforeEach, describe, expect, it, vi} from "vitest";
import * as authoring from "../../../services/informationRequestAuthoringService.ts";
import {
    ExchangeStatus,
    InformationRequestExecutionStandingKind,
    InformationRequestNextAction,
    InformationRequestState,
    InformationRequestSummaryDto,
} from "../../models/models.tsx";
import {useExchangeInformationRequests} from "./useExchangeInformationRequests.ts";

vi.mock("../../../services/informationRequestAuthoringService.ts", () => ({getExchangeInformationRequests: vi.fn()}));

const retained: InformationRequestSummaryDto = {
    id: "request-a",
    exchangeId: "exchange-a",
    title: "Periodic records request",
    state: InformationRequestState.CLOSED,
    completedCount: 5,
    requiredCount: 5,
    callerRoles: [],
    permissions: {canManage: false, canRespond: false, canReview: false},
    nextAction: InformationRequestNextAction.VIEW,
    executionStanding: {kind: InformationRequestExecutionStandingKind.ACTIVE},
};

describe("useExchangeInformationRequests", () =>
{
    beforeEach(() => vi.clearAllMocks());

    it("shows the tab when the server lists a request or offers creation, whatever the viewer's plan", async () =>
    {
        vi.mocked(authoring.getExchangeInformationRequests)
            .mockResolvedValueOnce({requests: [retained], canCreate: false})
            .mockResolvedValueOnce({requests: [], canCreate: true})
            .mockResolvedValueOnce({requests: [], canCreate: false});

        const {result} = renderHook(() => useExchangeInformationRequests("exchange-a"));
        await waitFor(() => expect(result.current.listing?.requests).toHaveLength(1));
        expect(result.current.visible).toBe(true);

        await act(() => result.current.reload());
        expect(result.current.visible).toBe(true);
        await act(() => result.current.reload());
        expect(result.current.visible).toBe(false);
        expect(authoring.getExchangeInformationRequests).toHaveBeenCalledWith("exchange-a");
    });

    it("reads nothing and hides the tab while the workspace has Information Requests turned off", async () => {
        vi.mocked(authoring.getExchangeInformationRequests).mockResolvedValue({requests: [retained], canCreate: true});

        const {result, rerender} = renderHook(
            ({enabled}: { enabled: boolean }) => useExchangeInformationRequests("exchange-a", undefined, enabled),
            {initialProps: {enabled: true}},
        );
        await waitFor(() => expect(result.current.visible).toBe(true));

        rerender({enabled: false});

        expect(result.current.visible).toBe(false);
        expect(result.current.listing).toBeNull();
        await act(() => result.current.reload());
        expect(result.current.visible).toBe(false);
        expect(authoring.getExchangeInformationRequests).toHaveBeenCalledTimes(1);
    });

    it("keeps the tab, with its error, when the listing fails for any reason but access", async () =>
    {
        vi.mocked(authoring.getExchangeInformationRequests).mockRejectedValueOnce({errorMessage: "Request failed"});

        const {result} = renderHook(() => useExchangeInformationRequests("exchange-a"));

        await waitFor(() => expect(result.current.error).toBe("Request failed"));
        expect(result.current.visible).toBe(true);
    });

    it("hides the tab when access to the listing is refused and loads nothing without an Exchange", async () =>
    {
        vi.mocked(authoring.getExchangeInformationRequests).mockRejectedValueOnce({
            errorMessage: "Access denied to list Information Requests",
            reasonCode: "INFORMATION_REQUEST_FORBIDDEN",
        });

        const {result, rerender} = renderHook(({exchangeId}: {exchangeId?: string}) => useExchangeInformationRequests(exchangeId), {
            initialProps: {exchangeId: "exchange-a" as string | undefined},
        });
        await waitFor(() => expect(result.current.error).toBe("Access denied to list Information Requests"));
        expect(result.current.visible).toBe(false);

        rerender({exchangeId: undefined});
        await waitFor(() => expect(result.current.listing).toBeNull());
        expect(authoring.getExchangeInformationRequests).toHaveBeenCalledTimes(1);
    });

    it("drops the earlier Exchange's listing as soon as another Exchange is chosen", async () => {
        let answerSecond!: (listing: { requests: InformationRequestSummaryDto[]; canCreate: boolean }) => void;
        vi.mocked(authoring.getExchangeInformationRequests)
            .mockResolvedValueOnce({requests: [retained], canCreate: true})
            .mockReturnValueOnce(new Promise(resolve => {
                answerSecond = resolve;
            }));
        const {result, rerender} = renderHook(({exchangeId}: {
            exchangeId: string
        }) => useExchangeInformationRequests(exchangeId), {
            initialProps: {exchangeId: "exchange-a"},
        });
        await waitFor(() => expect(result.current.listing?.requests).toHaveLength(1));

        rerender({exchangeId: "exchange-b"});

        expect(result.current.listing).toBeNull();
        await act(async () => answerSecond({requests: [], canCreate: false}));
        expect(result.current.listing).toEqual({requests: [], canCreate: false});
    });

    it("reads the listing again when the Exchange's status changes", async () => {
        vi.mocked(authoring.getExchangeInformationRequests)
            .mockResolvedValueOnce({requests: [retained], canCreate: true})
            .mockResolvedValueOnce({requests: [retained], canCreate: false});
        const {result, rerender} = renderHook(
            ({status}: { status: ExchangeStatus }) => useExchangeInformationRequests("exchange-a", status),
            {initialProps: {status: ExchangeStatus.ACCEPTED_STARTED}},
        );
        await waitFor(() => expect(result.current.listing?.canCreate).toBe(true));

        rerender({status: ExchangeStatus.ENDED});

        await waitFor(() => expect(result.current.listing?.canCreate).toBe(false));
        expect(authoring.getExchangeInformationRequests).toHaveBeenCalledTimes(2);
    });
});
