import React, { useRef } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { Colors } from '../../constants/colors';
import { Fonts } from '../../constants/fonts';
import Input from './Input';

interface OTPInputProps {
    value: string[];
    onChange: (value: string[]) => void;
    length?: number;
}

export default function OTPInput({ value, onChange, length = 6 }: OTPInputProps) {
    const inputRefs = useRef<Array<TextInput | null>>(Array(length).fill(null));

    const handleChangeText = (text: string, index: number) => {
        // Handle paste: if multiple digits, fill from current index
        const digits = text.replace(/[^0-9]/g, '');
        if (digits.length > 1) {
            const newValue = [...value];
            for (let i = 0; i < digits.length && index + i < length; i++) {
                newValue[index + i] = digits[i];
            }
            onChange(newValue);
            const nextIndex = Math.min(index + digits.length, length - 1);
            inputRefs.current[nextIndex]?.focus();
            return;
        }

        // Reject non-digits (single char)
        if (text && !/^[0-9]$/.test(text)) return;

        // Empty text means field was cleared (backspace handled in onKeyPress)
        if (!text) return;

        // Type digit: update value and advance
        const newValue = [...value];
        newValue[index] = text;
        onChange(newValue);
        if (index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace') {
            const newValue = [...value];
            if (value[index]) {
                // Current field has a value: clear it, stay on this field
                newValue[index] = '';
                onChange(newValue);
            } else if (index > 0) {
                // Current field is empty: clear previous and move back
                newValue[index - 1] = '';
                onChange(newValue);
                inputRefs.current[index - 1]?.focus();
            }
        }
    };

    return (
        <View style={styles.container}>
            {Array(length).fill(0).map((_, index) => (
                <Input
                    key={index}
                    ref={(ref: any) => { inputRefs.current[index] = ref; }}
                    style={styles.otpBox}
                    value={value[index]}
                    onChangeText={(text) => handleChangeText(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    keyboardType="number-pad"
                    maxLength={1}
                    selectTextOnFocus
                    autoFocus={index === 0}
                    placeholder="0"
                    placeholderTextColor={Colors.otpPlaceholder}
                />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    otpBox: {
        width: 51,
        height: 62,
        paddingHorizontal: 0,
        textAlign: 'center',
        fontSize: 24,
        fontFamily: Fonts.medium,
        borderRadius: 12,
    },
});
