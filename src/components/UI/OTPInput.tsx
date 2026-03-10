import React, { useRef } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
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
        // Reject non-digits
        if (text && !/^[0-9]$/.test(text)) return;

        if (!text && index > 0) {
            // Backspace: clear current and go back
            const newValue = [...value];
            newValue[index] = '';
            onChange(newValue);
            inputRefs.current[index - 1]?.focus();
        } else {
            // Type digit or clear first field
            const newValue = [...value];
            newValue[index] = text;
            onChange(newValue);
            if (text && index < length - 1) {
                inputRefs.current[index + 1]?.focus();
            }
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !value[index] && index > 0) {
            const newValue = [...value];
            newValue[index] = '';
            onChange(newValue);
            inputRefs.current[index - 1]?.focus();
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
        width: 48,
        height: 56,
        paddingHorizontal: 0,
        textAlign: 'center',
        fontSize: 22,
        fontFamily: Fonts.semiBold,
        borderRadius: 12,
    },
});
