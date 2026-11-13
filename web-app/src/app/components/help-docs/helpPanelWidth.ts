export const DEFAULT_HELP_PANEL_WIDTH = 400;
export const MIN_HELP_PANEL_WIDTH = 320;
export const TWO_PANE_MIN_HELP_PANEL_WIDTH = 760;
const WINDOW_PADDING = 80;

export function maxHelpPanelWidth(): number
{
    return Math.max(MIN_HELP_PANEL_WIDTH, window.innerWidth - WINDOW_PADDING);
}

export function clampHelpPanelWidth(width: number): number
{
    return Math.min(Math.max(width, MIN_HELP_PANEL_WIDTH), maxHelpPanelWidth());
}
