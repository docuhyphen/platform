import {Text, Title3} from "@fluentui/react-components";
import {Checkmark20Filled} from "@fluentui/react-icons";
import type {IndustriesContent} from "../../../model/industryModels.ts";
import {toElementId} from "../../../shared/toElementId.ts";
import {useIndustriesPageDetailsStyles} from "./IndustriesPageDetailsStyles.tsx";

interface IndustriesPageDetailsProps
{
    data: IndustriesContent;
}

export function IndustriesPageDetails({data}: IndustriesPageDetailsProps)
{
    const styles = useIndustriesPageDetailsStyles();

    return (
        <div id={"industry-detail-content-grid"}
             className={styles.grid2}>
            <section id={"industry-detail-use-cases"}
                     className={styles.panel}>
                <Title3 id={"industry-detail-use-cases-title"}
                        as="h2"
                        className={styles.panelTitle}>
                    Use cases
                </Title3>
                {data.useCases.map((useCase, index) => {
                    const useCaseKey = toElementId(useCase.title);
                    return (
                        <div id={`industry-detail-use-case-${useCaseKey}`}
                             key={useCase.title}
                             className={index === 0 ? undefined : styles.useCase}>
                            <Text id={`industry-detail-use-case-title-${useCaseKey}`}
                                  weight="semibold">{useCase.title}</Text><br id={`industry-detail-use-case-break-${useCaseKey}`}/>
                            <Text id={`industry-detail-use-case-body-${useCaseKey}`}>{useCase.body}</Text>
                        </div>
                    );
                })}
            </section>

            <section id={"industry-detail-benefits"}
                     className={styles.panel}>
                <Title3 id={"industry-detail-benefits-title"}
                        as="h2"
                        className={styles.panelTitle}>
                    How DocuHyphen helps
                </Title3>
                <ul id={"industry-detail-benefit-list"}
                    className={styles.bulletList}>
                    {data.benefits.map((benefit) => {
                        const benefitKey = toElementId(benefit);
                        return (
                            <li id={`industry-detail-benefit-${benefitKey}`}
                                key={benefit}
                                className={styles.bullet}>
                                <Checkmark20Filled id={`industry-detail-benefit-icon-${benefitKey}`}
                                                   className={styles.bulletIcon}/>
                                {benefit}
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
}
