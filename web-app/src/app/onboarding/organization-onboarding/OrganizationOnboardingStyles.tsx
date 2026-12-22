import {makeStyles, tokens} from "@fluentui/react-components";
import {onboardingSharedStyles} from "../OnboardingSharedStyles.tsx";

export const useOrganizationOnboardingStyles = makeStyles({
    container: onboardingSharedStyles.container,
    onboardingSection: onboardingSharedStyles.onboardingSection,
    onboardingSection1: onboardingSharedStyles.onboardingSection1,
    orgOnboardingContainer: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalL,
        justifyContent: "space-between",
    },
    onboardingSection2: onboardingSharedStyles.onboardingSection2,
    onboardingSection2_1: onboardingSharedStyles.onboardingSection2_1,
});
