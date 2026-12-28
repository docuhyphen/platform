import {Button, Text, Title1} from "@fluentui/react-components";
import {IndustryProductDemo} from "../../../landing/features-section/industry-product-demo/IndustryProductDemo.tsx";
import {SIGN_UP_URL} from "../../../landing/shared.ts";
import {SpeakToSalesDialog} from "../../../landing/speak-to-sales-dialog/SpeakToSalesDialog.tsx";
import type {IndustriesPageHeroProps} from "../../../model/industryModels.ts";
import {useIndustriesPageHeroStyles} from "./IndustriesPageHeroStyles.tsx";

export function IndustriesPageHero({data, workspaceDemo}: IndustriesPageHeroProps)
{
    const styles = useIndustriesPageHeroStyles();

    return (
        <section
            id="industry-detail-hero"
            className={styles.hero}
            aria-labelledby="industry-detail-title"
        >
            <div
                id="industry-detail-hero-text"
                className={styles.heroText}
            >
                <Text
                    id="industry-detail-name"
                    className={styles.name}
                >
                    {data.name}
                </Text>
                <Title1
                    id="industry-detail-title"
                    as="h1"
                    className={styles.heroTitle}
                >
                    {data.headline}
                </Title1>
                <Text
                    id="industry-detail-blurb"
                    as="p"
                    className={styles.heroBlurb}
                >
                    {data.blurb}
                </Text>
                <div
                    id="industry-detail-hero-actions"
                    className={styles.heroActions}
                >
                    <Button
                        id="industry-detail-start-free"
                        appearance="primary"
                        as="a"
                        href={SIGN_UP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        shape="circular"
                        size="large"
                        className={styles.action}
                    >
                        Start Free
                    </Button>
                    <SpeakToSalesDialog
                        trigger={(
                            <Button
                                id="industry-detail-speak-to-sales"
                                appearance="secondary"
                                shape="circular"
                                size="large"
                                className={styles.action}
                            >
                                Speak to sales
                            </Button>
                        )}
                    />
                </div>
            </div>
            <div
                id="industry-detail-product-demo"
                className={styles.heroDemo}
            >
                <IndustryProductDemo
                    demo={workspaceDemo}
                    mode="compact"
                />
            </div>
        </section>
    );
}
