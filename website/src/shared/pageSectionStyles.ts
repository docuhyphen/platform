import {tokens} from "@fluentui/react-components";
import type {GriffelStyle} from "@fluentui/react-components";
import {sectionStyles} from "../landing/sectionStyles.ts";

export const pageSectionStyles = {
    wrapper: {
        ...sectionStyles.wrapper,
        borderTopWidth: 0,
        backgroundColor: tokens.colorNeutralBackground1,
    },

    container: sectionStyles.container,

    heading: {
        ...sectionStyles.heading,
        alignSelf: "center",
        textAlign: "center",
    },
} satisfies Record<string, GriffelStyle>;
