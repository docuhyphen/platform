import {PageHero} from "../../../shared/page-hero/PageHero.tsx";
import {ProtectedDocumentPicture} from "./ProtectedDocumentPicture.tsx";

export function SecurityHero()
{
    return (
        <PageHero
            idPrefix="security"
            title="Share sensitive work. Keep control of it."
            description="You decide who gets in, what they can do, and when their access ends."
        >
            <ProtectedDocumentPicture/>
        </PageHero>
    );
}
