import {brandVariants} from "../../../../theme.ts";
import type {SoftShadowProps} from "../../../../model/exchangeLineModels.ts";
import {solidSilhouette} from "../sceneProjection.ts";

export function SoftShadow({id, origin, size, depth, radius}: SoftShadowProps)
{
    return (
        <path
            id={id}
            d={solidSilhouette("floor", origin, size, [{depth, inset: 0}], radius)}
            fill={brandVariants[60]}
            fillOpacity={0.16}
            filter="url(#line-contact-blur)"
        />
    );
}
