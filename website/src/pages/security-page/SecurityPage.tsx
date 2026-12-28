import {LinkButton} from "../../shared/link-button/LinkButton.tsx";
import {PageShell} from "../../shared/page-shell/PageShell.tsx";
import {QuestionList} from "../../shared/question-list/QuestionList.tsx";
import {SecurityControls} from "./security-controls/SecurityControls.tsx";
import {SecurityFoundation} from "./security-foundation/SecurityFoundation.tsx";
import {SecurityHero} from "./security-hero/SecurityHero.tsx";
import {securityQuestions} from "./securityPageData.ts";
import {useSecurityPageStyles} from "./SecurityPageStyles.tsx";

export function SecurityPage()
{
    const styles = useSecurityPageStyles();

    return (
        <PageShell constrain={false}>
            <SecurityHero/>
            <SecurityControls/>
            <SecurityFoundation/>
            <QuestionList
                id="security-questions"
                title="Good to know"
                questions={securityQuestions}
            >
                <LinkButton
                    id="security-contact-button"
                    to="/#home-contact-info"
                    appearance="primary"
                    className={styles.contact}
                >
                    Discuss your security requirements
                </LinkButton>
            </QuestionList>
        </PageShell>
    );
}
