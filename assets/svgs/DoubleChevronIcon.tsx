import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

type Direction = "up" | "down" | "left" | "right";

const rotationMap: Record<Direction, string> = {
    down: "0deg",
    up: "180deg",
    right: "-90deg",
    left: "90deg",
};

interface ChevronIconProps extends SvgProps {
}

export default function ChevronIcon({
    width = 24,
    height = 24,
    color = "#ffffff",
    ...rest
}: ChevronIconProps) {
    return (
        <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...rest}>
            <Path d="M5 6L11 12L5 18" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <Path d="M13 6L19 12L13 18" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>

    );
}
