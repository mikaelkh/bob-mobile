import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

type Direction = "up" | "down" | "left" | "right";

const rotationMap: Record<Direction, string> = {
    left: "0",
    right: "180",
    up: "90",
    down: "-90",
};

interface ArrowIconProps extends SvgProps {
    dir?: Direction;
}

export default function ArrowIcon({
    width = 24,
    height = 24,
    color = "white",
    dir = "left",
    ...rest
}: ArrowIconProps) {
    return (
        <Svg
            width={width}
            height={height}
            viewBox="0 0 24 24"
            fill="none"
            rotation={Number(rotationMap[dir])}
            {...rest}
        >
            <Path
                d="M10 18L4 12L10 6"
                stroke={color}
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M6 12H20"
                stroke={color}
                strokeWidth={1.5}
                strokeLinecap="round"
            />
        </Svg>
    );
}
