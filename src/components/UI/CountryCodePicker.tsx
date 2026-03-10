import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, type ViewStyle } from 'react-native';
import { Colors } from '../../constants/colors';
import { Fonts } from '../../constants/fonts';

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
            activeOpacity={0.7}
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
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 8,
        backgroundColor: Colors.inputBackground,
        gap: 12,
    },
    flagContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    flag: {
        fontSize: 28,
    },
    code: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.placeholder,
    },
});
