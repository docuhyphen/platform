import {tokens} from "@fluentui/react-components";
import {Alert24Filled, Database24Filled, Receipt24Filled} from "@fluentui/react-icons";
import {brandVariants} from "../../../../theme.ts";
import {SYSTEM_TRACKS} from "../sceneLayout.ts";
import {smoothPath} from "../sceneProjection.ts";
import {SoftShadow} from "../soft-solid/SoftShadow.tsx";
import {SoftSolid} from "../soft-solid/SoftSolid.tsx";
import {useConnectedSystemsStyles} from "./ConnectedSystemsStyles.tsx";

const SYSTEMS = [
    {id: "records", icon: Database24Filled},
    {id: "billing", icon: Receipt24Filled},
    {id: "alerts", icon: Alert24Filled},
] as const;
const SOURCE_TRACK = 820;
const TILE_SIZE = 76;

const cablePath = (track: number): string => smoothPath([
    {x: SOURCE_TRACK, y: 150, z: 1},
    {x: SOURCE_TRACK, y: 184, z: 1},
    {x: track, y: 184, z: 1},
    {x: track, y: 219, z: 1},
    {x: track, y: 240, z: -21},
    {x: track, y: 284, z: -21},
], 16);

export function ConnectedSystems()
{
    const styles = useConnectedSystemsStyles();

    return (
        <g id="connected-systems">
            {SYSTEMS.map(({id, icon: Icon}, index) => (
                <g
                    id={`connected-system-${id}`}
                    key={id}
                >
                    <path
                        id={`connected-system-cable-${id}`}
                        className={styles.cable}
                        d={cablePath(SYSTEM_TRACKS[index])}
                    />
                    <path
                        id={`connected-system-signal-${id}`}
                        className={styles.signal}
                        d={cablePath(SYSTEM_TRACKS[index])}
                        pathLength={100}
                    />
                    <SoftShadow
                        id={`connected-system-shadow-${id}`}
                        origin={[SYSTEM_TRACKS[index] - TILE_SIZE / 2 + 4, 288]}
                        size={[TILE_SIZE, TILE_SIZE]}
                        depth={-22}
                        radius={30}
                    />
                    <SoftSolid
                        id={`connected-system-tile-${id}`}
                        plane="floor"
                        origin={[SYSTEM_TRACKS[index] - TILE_SIZE / 2, 280]}
                        size={[TILE_SIZE, TILE_SIZE]}
                        depth={[-20, -10]}
                        radius={26}
                        tone="ocean"
                    >
                        <rect
                            id={`connected-system-glow-${id}`}
                            className={styles.glow}
                            width={TILE_SIZE}
                            height={TILE_SIZE}
                            rx={26}
                            fill={brandVariants[100]}
                        />
                        <g
                            id={`connected-system-symbol-${id}`}
                            color={tokens.colorNeutralForegroundOnBrand}
                            transform="translate(18.8 18.8) scale(1.6)"
                        >
                            <Icon id={`connected-system-icon-${id}`}/>
                        </g>
                    </SoftSolid>
                </g>
            ))}
        </g>
    );
}
