import React, { forwardRef, useState } from 'react';
import { StyleSheet, TextInput, type TextInputProps } from 'react-native';
import { Colors } from '../../constants/colors';
import { Fonts } from '../../constants/fonts';

const Input = forwardRef<TextInput, TextInputProps>(({ style, onFocus, onBlur, ...rest }, ref) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <TextInput
            ref={ref}
            style={[
                styles.input,
                isFocused && styles.inputFocused,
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
    );
});

export default Input;

const styles = StyleSheet.create({
    input: {
        height: 52,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 8,
        width: '100%',
        paddingHorizontal: 16,
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.text,
        backgroundColor: Colors.inputBackground,
    },
    inputFocused: {
        borderColor: Colors.borderFocused,
    },
});
