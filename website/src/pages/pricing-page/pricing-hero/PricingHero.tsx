import {PageHero} from "../../../shared/page-hero/PageHero.tsx";
import {SeatPicture} from "./SeatPicture.tsx";

export function PricingHero()
{
    return (
        <PageHero
            idPrefix="pricing"
            title="Pay for your team. Everyone else is free."
            description="Invite every client, partner and supplier you work with. They respond securely, with no account and no extra seat."
        >
            <SeatPicture/>
        </PageHero>
    );
}
