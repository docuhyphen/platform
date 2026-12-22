import React, {useEffect, useRef, useState} from 'react';
import {mergeClasses, Text} from "@fluentui/react-components";
import {useSignInSignUpTipsCarouselStyles} from "./SignInSignUpTipsCarouselStyles.tsx";

interface Slide
{
    title: string;
    description: string;
}

interface CarouselProps
{
    slides: Slide[];
}

const SignInSignUpTipsCarousel: React.FC<CarouselProps> = ({slides}) =>
{
    const [currentIndex, setCurrentIndex] = useState(0);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const styles = useSignInSignUpTipsCarouselStyles();

    const startAutoPlay = () =>
    {
        intervalRef.current = setInterval(() =>
        {
            setCurrentIndex(prevIndex => (prevIndex + 1) % slides.length);
        }, 3000);
    };

    const stopAutoPlay = () =>
    {
        if (intervalRef.current)
        {
            clearInterval(intervalRef.current);
        }
    };

    useEffect(() =>
    {
        startAutoPlay();
        return () => stopAutoPlay();
    }, []);

    return (
        <div
            id={"authorization-tips-carousel"}
            className={styles.carousel}
            onMouseEnter={stopAutoPlay}
            onMouseLeave={startAutoPlay}
            onFocus={stopAutoPlay}
            onBlur={startAutoPlay}>
            <div
                id={"authorization-tips-carousel-slides"}
                className={styles.carouselInner}>
                {slides.map((slide, index) => (
                    <div
                        id={`authorization-tip-slide-${index}`}
                        className={mergeClasses(
                            styles.carouselItem,
                            currentIndex === index && styles.carouselItemActive,
                        )}
                        key={index}
                    >
                        <Text
                            id={`authorization-tip-title-${index}`}
                            size={500}>
                            {slide.title}
                        </Text>
                        <p id={`authorization-tip-description-${index}`}>{slide.description}</p>
                    </div>
                ))}
            </div>
            <div
                id={"authorization-tips-carousel-dots"}
                className={styles.carouselDots}>
                {slides.map((_, index) => (
                    <button
                        id={`authorization-tip-dot-${index}`}
                        key={index}
                        type="button"
                        aria-label={`Show tip ${index + 1} of ${slides.length}`}
                        aria-current={currentIndex === index ? "true" : undefined}
                        className={mergeClasses(
                            styles.dot,
                            currentIndex === index && styles.dotActive,
                        )}
                        onClick={() => setCurrentIndex(index)}>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SignInSignUpTipsCarousel;
