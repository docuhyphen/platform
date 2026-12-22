export type RiskVariantClass = "card1" | "card2" | "card3" | "card4";

export type RiskItem = {
    id: number;
    subtitle: string;
    title: string;
    body: string;
    imageSrc: string;
    imageAlt: string;
    imagePosition?: string;
    variantClass: RiskVariantClass;
};
