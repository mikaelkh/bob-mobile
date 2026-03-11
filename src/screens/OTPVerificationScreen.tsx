import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { RootStackParamList } from '../../App';
import OTPInput from '../components/UI/OTPInput';
import { Colors } from '../constants/colors';
import { Fonts } from '../constants/fonts';
import { Layout } from '../constants/layout';

type Props = NativeStackScreenProps<RootStackParamList, 'OTPVerification'>;

export default function OTPVerificationScreen({ navigation, route }: Props) {
    const [otpCode, setOtpCode] = useState<string[]>(Array(6).fill(''));
    const phoneNumber = route.params?.phoneNumber ?? '';

    const isFilled = otpCode.every((d) => d !== '');

    const handleVerify = () => {
        navigation.navigate('VerifyInformation');
    };

    const handleResendOTP = () => {
        // TODO: call resend API
        setOtpCode(Array(6).fill(''));
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Verify your{'\n'}phone number</Text>
                <Text style={styles.subtitle}>
                    Enter the 6-digit code sent to{' '}
                    {phoneNumber ? (
                        <Text style={styles.phoneNumber}>{phoneNumber}</Text>
                    ) : (
                        'your phone'
                    )}
                </Text>

                <View style={styles.otpContainer}>
                    <OTPInput
                        value={otpCode}
                        onChange={setOtpCode}
                        length={6}
                        onResendOTP={handleResendOTP}
                    />
                </View>
            </View>

            <TouchableOpacity
                style={[styles.button, !isFilled && styles.buttonDisabled]}
                onPress={handleVerify}
                disabled={!isFilled}
            >
                <Text style={styles.buttonText}>Verify</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingHorizontal: Layout.screenPaddingHorizontal,
        paddingTop: 80,
        paddingBottom: 40,
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 28,
        fontFamily: Fonts.bold,
        color: Colors.text,
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 15,
        fontFamily: Fonts.regular,
        color: Colors.textSecondary,
        marginBottom: 36,
        lineHeight: 22,
    },
    phoneNumber: {
        color: Colors.text,
        fontFamily: Fonts.semiBold,
    },
    otpContainer: {
        marginBottom: 32,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonDisabled: {
        opacity: 0.4,
    },
    buttonText: {
        color: Colors.background,
        fontSize: 16,
        fontFamily: Fonts.bold,
    },
});
