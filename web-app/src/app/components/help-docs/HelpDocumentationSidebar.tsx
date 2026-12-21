import React from "react";
import {mergeClasses, Portal} from "@fluentui/react-components";
import {ReOrderDotsVerticalRegular} from "@fluentui/react-icons";
import type {HelpArticleRequest, HelpViewer} from "./model/helpDocModels";
import {useHelpDocumentationSidebarStyles} from "./HelpDocumentationSidebarStyles.tsx";
import {useHelpPanelResize} from "./useHelpPanelResize.ts";
import {maxHelpPanelWidth, MIN_HELP_PANEL_WIDTH, TWO_PANE_MIN_HELP_PANEL_WIDTH} from "./helpPanelWidth.ts";
import {useHelpDocumentationNavigation} from "./useHelpDocumentationNavigation.ts";
import {useIsMobile} from "../../../utils/useMediaQuery.ts";
import HelpDocumentationHeader from "./help-documentation-header/HelpDocumentationHeader.tsx";
import HelpDocumentationNav from "./help-documentation-nav/HelpDocumentationNav.tsx";
import HelpArticleView from "./help-article-view/HelpArticleView.tsx";

type HelpDocumentationSidebarProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    viewer: HelpViewer;
    request?: HelpArticleRequest;
    reserveSpace?: boolean;
};

const HelpDocumentationSidebar: React.FC<HelpDocumentationSidebarProps> = (
    {
        isOpen,
        onOpenChange,
        viewer,
        request,
        reserveSpace = true,
    }) =>
{
    const styles = useHelpDocumentationSidebarStyles();
    const navigation = useHelpDocumentationNavigation(viewer, request);
    const {panelWidth, panelStyle, onResizePointerDown, onResizeKeyDown} = useHelpPanelResize();
    const isMobile = useIsMobile();
    const isWide = !isMobile && panelWidth >= TWO_PANE_MIN_HELP_PANEL_WIDTH;

    if (!isOpen || !navigation.activeArticle) return null;

    return (
        <>
            {reserveSpace && (
                <div id="help-documentation-sidebar-spacer"
                     className={styles.spacer}
                     style={panelStyle}
                     aria-hidden/>
            )}

            <Portal>
                <aside id="help-documentation-sidebar-panel"
                       aria-label="Help"
                       className={styles.panel}
                       style={panelStyle}>
                    <div id="help-documentation-resize-handle"
                         className={styles.resizeHandle}
                         role="separator"
                         aria-orientation="vertical"
                         aria-label="Resize help panel"
                         aria-valuenow={panelWidth}
                         aria-valuemin={MIN_HELP_PANEL_WIDTH}
                         aria-valuemax={maxHelpPanelWidth()}
                         tabIndex={0}
                         title="Drag or use the arrow keys to resize"
                         onPointerDown={onResizePointerDown}
                         onKeyDown={onResizeKeyDown}>
                        <span id="help-documentation-resize-grip"
                              className={styles.resizeGrip}
                              aria-hidden>
                            <ReOrderDotsVerticalRegular/>
                        </span>
                    </div>

                    <HelpDocumentationHeader navigation={navigation}
                                             isWide={isWide}
                                             canCopyLink={!viewer.isPublic}
                                             onClose={() => onOpenChange(false)}/>

                    <div id="help-documentation-body"
                         className={mergeClasses(styles.body, isWide && styles.bodyWide)}>
                        {(isWide || navigation.showNav) && (
                            <HelpDocumentationNav navigation={navigation}
                                                  isWide={isWide}/>
                        )}
                        {(isWide || !navigation.showNav) && (
                            <HelpArticleView navigation={navigation}
                                             viewer={viewer}/>
                        )}
                    </div>
                </aside>
            </Portal>
        </>
    );
};

export default HelpDocumentationSidebar;
