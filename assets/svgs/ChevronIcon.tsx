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
    dir?: Direction;
}

export default function ChevronIcon({
    width = 14,
    height = 8,
    color = "#222222",
    dir = "down",
    ...rest
}: ChevronIconProps) {
    return (
        <Svg
            width={width}
            height={height}
            viewBox="0 0 14 8"
            fill="none"
            style={{ transform: [{ rotate: rotationMap[dir] }] }}
            {...rest}
        >
            <Path
                d="M1 1L7 7L13 1"
                stroke={color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
}
