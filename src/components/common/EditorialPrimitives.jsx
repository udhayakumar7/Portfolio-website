import { useRef } from "react";
import { useDividerDraw } from "../../hooks/useAboutAnimations";

export const FOCUS_RING =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1E1E]";

export function SectionContainer({ children, className = "" }) {
    return (
        <div
            className={`mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20 ${className}`}
        >
            {children}
        </div>
    );
}

export function DrawingDivider({ className = "", delay = 0 }) {
    const dividerRef = useRef(null);
    useDividerDraw(dividerRef, { delay });

    return (
        <div
            ref={dividerRef}
            aria-hidden="true"
            className={`h-px w-full bg-[#1E1E1E]/15 will-change-transform ${className}`}
        />
    );
}
