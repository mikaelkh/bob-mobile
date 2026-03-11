import React from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    type TouchableOpacityProps,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { Fonts } from '../../constants/fonts';

type ButtonVariant = 'primary';

interface ButtonProps extends TouchableOpacityProps {
    children: React.ReactNode;
    variant?: ButtonVariant;
    loading?: boolean;
}

export default function Button({ children, variant = 'primary', loading = false, style, disabled, ...rest }: ButtonProps) {
    return (
        <TouchableOpacity
            style={[styles.base, variant === 'primary' && styles.primary, style]}
            activeOpacity={0.8}
            disabled={disabled || loading}
            {...rest}
        >
            {loading ? (
                <ActivityIndicator color={Colors.text} />
            ) : (
                <Text style={[styles.text, variant === 'primary' && styles.primaryText]}>
                    {children}
                </Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    base: {
        width: '100%',
        padding: 16,
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primary: {
        backgroundColor: Colors.primary,
    },
    text: {
        fontSize: 16,
        fontFamily: Fonts.semiBold,
    },
    primaryText: {
        color: Colors.buttonText,
    },
});
