import { useRef, useState, useEffect } from "react";

/**
 * ParallaxTilt - Wraps child elements in a smooth 3D perspective tilt container.
 * Features:
 * - Dynamic 3D rotation following cursor position (rotateX, rotateY).
 * - Depth layering for child elements with `transform-style: preserve-3d`.
 * - Interactive dynamic specular light glare reflecting cursor position.
 * - Smooth spring-like lerp physics on enter and reset on leave.
 */
const ParallaxTilt = ({
    children,
    className = "",
    style = {},
    maxTilt = 10,
    perspective = 1000,
    scale = 1.02,
    glare = true,
    disabled = false,
    ...rest
}) => {
    const cardRef = useRef(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50, opacity: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const reqRef = useRef(null);

    // Track cursor movement across card
    const handleMouseMove = (e) => {
        if (disabled || !cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const clientX = e.clientX - rect.left;
        const clientY = e.clientY - rect.top;

        // Normalise between -1 and 1
        const xPercent = (clientX / rect.width) * 2 - 1;
        const yPercent = (clientY / rect.height) * 2 - 1;

        // Invert Y for correct 3D perspective feel
        const rotateX = -yPercent * maxTilt;
        const rotateY = xPercent * maxTilt;

        // Glare percentage
        const glareX = (clientX / rect.width) * 100;
        const glareY = (clientY / rect.height) * 100;

        if (reqRef.current) cancelAnimationFrame(reqRef.current);
        reqRef.current = requestAnimationFrame(() => {
            setTilt({
                x: rotateX,
                y: rotateY,
                glareX,
                glareY,
                opacity: 1,
            });
        });
    };

    const handleMouseEnter = () => {
        if (disabled) return;
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        if (disabled) return;
        setIsHovered(false);
        if (reqRef.current) cancelAnimationFrame(reqRef.current);
        reqRef.current = requestAnimationFrame(() => {
            setTilt({
                x: 0,
                y: 0,
                glareX: 50,
                glareY: 50,
                opacity: 0,
            });
        });
    };

    useEffect(() => {
        return () => {
            if (reqRef.current) cancelAnimationFrame(reqRef.current);
        };
    }, []);

    const transform = disabled
        ? undefined
        : isHovered
        ? `perspective(${perspective}px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
        : `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;

    const transition = isHovered
        ? "transform 0.12s ease-out, box-shadow 0.25s ease-out"
        : "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s ease-out";

    return (
        <div
            ref={cardRef}
            className={className}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                position: "relative",
                transformStyle: "preserve-3d",
                transform,
                transition,
                ...style,
            }}
            {...rest}
        >
            {children}

            {glare && !disabled && (
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        pointerEvents: "none",
                        borderRadius: "inherit",
                        zIndex: 20,
                        background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.05) 40%, transparent 80%)`,
                        opacity: tilt.opacity,
                        transition: isHovered ? "opacity 0.2s ease" : "opacity 0.5s ease",
                        mixBlendMode: "overlay",
                    }}
                />
            )}
        </div>
    );
};

export default ParallaxTilt;
