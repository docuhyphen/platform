import React from "react";
import {Button, Tooltip} from "@fluentui/react-components";
import {ChevronLeftRegular, ChevronRightRegular, GridRegular} from "@fluentui/react-icons";
import {DocumentDetailedDto} from "../../../../models/models.tsx";
import {useExchangeDocumentPreviewStripStyles} from "./ExchangeDocumentPreviewStripStyles.tsx";
import {useDocumentStrip} from "../useDocumentStrip.ts";

interface ExchangeDocumentPreviewStripProps
{
    documents: DocumentDetailedDto[];
    selectedDocumentId?: string;
    onShowGrid: () => void;
    renderDocument: (document: DocumentDetailedDto) => React.ReactNode;
}

const ExchangeDocumentPreviewStrip: React.FC<ExchangeDocumentPreviewStripProps> = (props) =>
{
    const styles = useExchangeDocumentPreviewStripStyles();
    const {stripRef, canScrollLeft, canScrollRight, scrollByCard, onStripKeyDown} = useDocumentStrip(
        props.selectedDocumentId,
        props.documents.length
    );
    const hasOverflow = canScrollLeft || canScrollRight;

    return (
        <div id="exchange-documents-strip-layout"
                 className={styles.stripLayout}>
                <div id="exchange-documents-left-controls"
                     className={styles.leftControls}>
                    {hasOverflow && (
                        <Tooltip content="Scroll documents left"
                                 relationship={"label"}>
                            <Button id="exchange-documents-scroll-left"
                                    className={styles.leftNavigationButton}
                                    appearance="subtle"
                                    shape="circular"
                                    disabled={!canScrollLeft}
                                    icon={<ChevronLeftRegular/>}
                                    onClick={() => scrollByCard(-1)}/>
                        </Tooltip>
                    )}
                    <Tooltip content="Show documents in grid"
                             relationship={"label"}>
                        <Button id="exchange-documents-show-grid"
                                className={styles.gridViewButton}
                                appearance="subtle"
                                shape="circular"
                                icon={<GridRegular/>}
                                onClick={props.onShowGrid}/>
                    </Tooltip>
                </div>
                <div id="documents-list-cards"
                     ref={stripRef}
                     className={styles.cardListSection}
                     tabIndex={0}
                     aria-label="Exchange documents"
                     onKeyDown={onStripKeyDown}>
                    {props.documents.map(props.renderDocument)}
                </div>
                {hasOverflow && (
                    <Tooltip content="Scroll documents right"
                             relationship={"label"}>
                        <Button id="exchange-documents-scroll-right"
                                className={styles.scrollButton}
                                appearance="subtle"
                                shape="circular"
                                disabled={!canScrollRight}
                                icon={<ChevronRightRegular/>}
                                onClick={() => scrollByCard(1)}/>
                    </Tooltip>
                )}
        </div>
    );
};

export default ExchangeDocumentPreviewStrip;
