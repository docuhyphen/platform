import {cleanup, fireEvent, render, screen, within} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";
import {afterEach, beforeEach, describe, expect, it} from "vitest";
import App from "../../App.tsx";
import {bundledPages} from "../bundledPages.ts";
import {pricingFeatureGroups, pricingPlans} from "./PricingPageData.ts";

describe("pricing page", () =>
{
    beforeEach(() =>
    {
        render(
            <MemoryRouter initialEntries={["/pricing"]}>
                <App pages={bundledPages}/>
            </MemoryRouter>,
        );
    });

    afterEach(cleanup);

    it("switches every plan between yearly and monthly prices", () =>
    {
        const plans = within(document.getElementById("pricing-plan-list")!);
        pricingPlans.forEach(({annualPrice}) => expect(plans.getByText(annualPrice)).toBeTruthy());

        fireEvent.click(screen.getByRole("button", {name: "Monthly"}));
        pricingPlans.forEach(({monthlyPrice}) => expect(plans.getByText(monthlyPrice)).toBeTruthy());
    });

    it("opens each comparison group with a value for every plan", () =>
    {
        const [firstGroup, ...otherGroups] = pricingFeatureGroups;
        otherGroups.forEach(({title}) => fireEvent.click(screen.getByRole("button", {name: title})));

        [firstGroup, ...otherGroups].forEach(({title, features}) =>
        {
            const cells = within(screen.getByRole("table", {name: title})).getAllByRole("cell", {hidden: true});
            expect(cells).toHaveLength(features.length * pricingPlans.length);
        });
    });
});
