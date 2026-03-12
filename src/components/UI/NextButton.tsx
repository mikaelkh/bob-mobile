import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, TouchableOpacity, View, type TouchableOpacityProps } from 'react-native';
import DoubleChevronIcon from '../../../assets/svgs/DoubleChevronIcon';
import { Colors } from '../../constants/colors';

interface NextButtonProps extends TouchableOpacityProps { }

export default function NextButton({ style, disabled, ...rest }: NextButtonProps) {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.container, disabled && styles.disabled, style]}
            disabled={disabled}
            {...rest}
        >
            <LinearGradient
                colors={['rgba(255,255,255,0.4)', 'rgba(255,255,255,0.1)']}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={styles.gradientBorder}
            />
            <View style={styles.button}>
                <DoubleChevronIcon color="white" />
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 50,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
    },
    gradientBorder: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: 25,
    },
    button: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.buttonBackground,
        alignItems: 'center',
        justifyContent: 'center',
    },
    disabled: {
        opacity: 0.4,
    },
});
