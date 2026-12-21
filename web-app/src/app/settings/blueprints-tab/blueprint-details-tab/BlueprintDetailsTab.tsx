import {Accordion, AccordionHeader, AccordionItem, AccordionPanel, Subtitle2} from '@fluentui/react-components';
import {BlueprintEditorForm} from '../useBlueprintEditorForm.ts';
import BlueprintDetailsSection from './blueprint-details-section/BlueprintDetailsSection.tsx';
import BlueprintExchangeDetailsSection
    from './blueprint-exchange-details-section/BlueprintExchangeDetailsSection.tsx';
import {useBlueprintDetailsTabStyles} from './BlueprintDetailsTabStyles.tsx';

interface BlueprintDetailsTabProps
{
    form: BlueprintEditorForm;
}

const BlueprintDetailsTab = ({form}: BlueprintDetailsTabProps) =>
{
    const styles = useBlueprintDetailsTabStyles();

    return (
        <div id={"blueprint-editor-div"}
             className={styles.detailsFields}>
            <Subtitle2 id={"blueprint-editor-blueprint-details-heading"}
                       as={"h3"}>
                Blueprint details
            </Subtitle2>
            <BlueprintDetailsSection form={form}/>
            <Accordion id={"blueprint-editor-accordion"}
                       collapsible>
                <AccordionItem id={"blueprint-editor-accordion-item-2"}
                               value="exchange">
                    <AccordionHeader id={"blueprint-editor-exchange-details-accordion-header"}>
                        Exchange details
                    </AccordionHeader>
                    <AccordionPanel id={"blueprint-editor-accordion-panel-2"}>
                        <div id={"blueprint-editor-div-2"}
                             className={styles.detailsFields}>
                            <BlueprintExchangeDetailsSection form={form}/>
                        </div>
                    </AccordionPanel>
                </AccordionItem>
            </Accordion>
        </div>
    );
};

export default BlueprintDetailsTab;
