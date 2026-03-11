import React, { forwardRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from 'react-native';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';

type InputProps = TextInputProps & {
    label?: string;
    containerStyle?: StyleProp<ViewStyle>;
    error?: string | null;
};

const Input = forwardRef<TextInput, InputProps>(({ style, onFocus, onBlur, label, containerStyle, error, ...rest }, ref) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={containerStyle}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TextInput
                ref={ref}
                style={[
                    styles.input,
                    isFocused && styles.inputFocused,
                    error && styles.inputError,
                    style,
                ]}
                placeholderTextColor={Colors.placeholder}
                selectionColor={Colors.primary}
                onFocus={(e) => {
                    setIsFocused(true);
                    onFocus?.(e);
                }}
                onBlur={(e) => {
                    setIsFocused(false);
                    onBlur?.(e);
                }}
                {...rest}
            />
            {!!error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
});

export default Input;

const styles = StyleSheet.create({
    label: {
        ...Typography.label,
        color: Colors.placeholder,
        marginBottom: 8,
    },
    input: {
        height: 52,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 12,
        width: '100%',
        paddingHorizontal: 13,
        ...Typography.inputText,
        color: Colors.text,
        backgroundColor: Colors.inputBackground,
    },
    inputFocused: {
        borderColor: Colors.borderFocused,
    },
    inputError: {
        borderColor: Colors.error,
    },
    errorText: {
        ...Typography.small,
        color: Colors.error,
    },
});
