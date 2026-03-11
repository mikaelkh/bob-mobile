import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, type ViewStyle } from 'react-native';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';

export interface Country {
    countryCode: string;
    countryCallingCode: string;
    countryNameEn: string;
    flag: string;
}

interface CountryCodePickerProps {
    country: Country;
    onPress?: () => void;
    style?: ViewStyle;
}

export default function CountryCodePicker({
    country,
    onPress,
    style,
}: CountryCodePickerProps) {
    return (
        <TouchableOpacity
            style={[styles.container, style]}
            onPress={onPress}
            activeOpacity={0.9}
        >
            <View style={styles.flagContainer}>
                <Text style={styles.flag}>{country.flag}</Text>
            </View>
            <Text style={styles.code}>+{country.countryCallingCode}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 52,
        paddingHorizontal: 13,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 12,
        backgroundColor: Colors.inputBackground,
        gap: 13,
    },
    flagContainer: {
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    flag: {
        fontSize: 20,
    },
    code: {
        ...Typography.inputText,
        color: Colors.placeholder,
    },
});
