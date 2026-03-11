import React from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { Colors } from '../../constants/colors';

interface ProgressBarProps extends ViewProps {
    /** Progress value between 0 and 1 */
    progress: number;
}

export default function ProgressBar({ progress, style, ...rest }: ProgressBarProps) {
    const clampedProgress = Math.min(1, Math.max(0, progress));

    return (
        <View style={[styles.track, style]} {...rest}>
            <View style={[styles.fill, { width: `${clampedProgress * 100}%` }]} />
        </View>
    );
}

const styles = StyleSheet.create({
    track: {
        height: 10,
        borderRadius: 100,
        backgroundColor: Colors.progressBackground,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        borderRadius: 100,
        backgroundColor: Colors.progressFill,
    },
});
