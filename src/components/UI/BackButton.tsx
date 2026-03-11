import React from 'react';
import { StyleSheet, TouchableOpacity, type ViewStyle } from 'react-native';
import Animated, { type AnimatedStyle } from 'react-native-reanimated';
import ArrowIcon from '../../../assets/svgs/ArrowIcon';
import { Colors } from '../../constants/colors';

interface BackButtonProps {
    onPress?: () => void;
    style?: AnimatedStyle<ViewStyle>;
    disabled?: boolean;
}

export default function BackButton({ onPress, style, disabled }: BackButtonProps) {
    return (
        <Animated.View style={[styles.container, style]}>
            <TouchableOpacity
                activeOpacity={0.7}
                onPress={onPress}
                disabled={disabled}
                style={styles.touchable}
            >
                <ArrowIcon width={24} height={24} color="white" dir="left" />
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 38,
        height: 38,
        backgroundColor: Colors.overlayLight,
        borderRadius: 19,
        alignItems: 'center',
        justifyContent: 'center',
    },
    touchable: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
