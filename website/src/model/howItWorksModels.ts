export type HowItWorksIllustrationClass =
    | "illustrationOne"
    | "illustrationTwo"
    | "illustrationThree"
    | "illustrationFour";

export type HowItWorksAnimationClass =
    | "stepFirst"
    | "stepSecond"
    | "stepThird"
    | "stepFourth";

export type HowItWorksStep = {
    number: string;
    title: string;
    description: string;
    illustrationLabel: string;
    illustrationClass: HowItWorksIllustrationClass;
    animationClass: HowItWorksAnimationClass;
};
