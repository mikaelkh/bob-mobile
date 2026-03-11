import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { parsePhoneNumber, type CountryCode } from 'libphonenumber-js';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView, type KeyboardAwareScrollViewRef } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CheckBadgeIcon from '../../assets/svgs/CheckBadgeIcon';
import BackButton from '../components/UI/BackButton';
import NextButton from '../components/UI/NextButton';
import OTPInput from '../components/UI/OTPInput';
import ProgressBar from '../components/UI/ProgressBar';
import { Colors } from '../constants/colors';
import { Fonts } from '../constants/fonts';
import { Layout } from '../constants/layout';
import { Typography } from '../constants/typography';
import type { RootStackParamList } from '../navigation/types';

const RESEND_COOLDOWN = 60; // seconds

type Props = NativeStackScreenProps<RootStackParamList, 'OTPVerification'>;

export default function OTPVerificationScreen({ navigation, route }: Props) {
    const insets = useSafeAreaInsets();
    const scrollRef = useRef<KeyboardAwareScrollViewRef>(null);
    const [otpCode, setOtpCode] = useState<string[]>(Array(6).fill(''));
    const [secondsLeft, setSecondsLeft] = useState(RESEND_COOLDOWN);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const phoneNumber = route.params?.phoneNumber ?? '';
    const countryCode = route.params?.countryCode as CountryCode | undefined;

    const formattedPhone = useMemo(() => {
        if (!phoneNumber) return '';
        try {
            const parsed = parsePhoneNumber(phoneNumber, countryCode);
            return parsed?.formatInternational() ?? phoneNumber;
        } catch {
            return phoneNumber;
        }
    }, [phoneNumber, countryCode]);

    const startTimer = useCallback(() => {
        setSecondsLeft(RESEND_COOLDOWN);
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setSecondsLeft((prev) => {
                if (prev <= 1) {
                    if (timerRef.current) clearInterval(timerRef.current);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    }, []);

    useEffect(() => {
        startTimer();
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [startTimer]);

    // Ensure layout is lifted when keyboard opens via autoFocus on initial navigation
    useEffect(() => {
        const timer = setTimeout(() => {
            scrollRef.current?.assureFocusedInputVisible();
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    const handleResendOTP = () => {
        setOtpCode(Array(6).fill(''));
        startTimer();
    };

    const formatTime = (s: number) => {
        const mins = String(Math.floor(s / 60)).padStart(2, '0');
        const secs = String(s % 60).padStart(2, '0');
        return `${mins}:${secs}`;
    };

    const isFilled = otpCode.every((d) => d !== '');

    const handleVerify = () => {
        navigation.navigate('VerifyInformation');
    };

    return (
        <View style={styles.container}>
            {/* ── Dots pattern overlay ── */}
            <View pointerEvents='none' style={styles.dotsPattern}>
                <Image
                    source={require('../../assets/images/bg-dots-pattern.png')}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode='cover'
                />
            </View>
            {/* ── Header ── */}
            <View style={[styles.header, { paddingTop: insets.top }]}>
                <BackButton onPress={() => navigation.goBack()} />

                <View style={styles.progressContainer}>
                    <ProgressBar progress={0.5} style={styles.progressBar} />
                </View>

                <Text style={styles.stepText}>1/2</Text>
            </View>

            {/* ── Content ── */}
            <KeyboardAwareScrollView
                ref={scrollRef}
                style={styles.content}
                contentContainerStyle={styles.contentContainer}
                bottomOffset={215}
                keyboardShouldPersistTaps="handled"
                bounces={false}
                overScrollMode="never"
            >
                <View>
                    <CheckBadgeIcon width={60} height={60} />
                </View>

                <Text style={styles.title}>Enter Verification Code</Text>
                <Text style={styles.subtitle}>
                    We've sent a one-time password (OTP) to{'\n'}your mobile number{' '}
                    {phoneNumber ? (
                        <Text style={styles.phoneNumber}>{formattedPhone}</Text>
                    ) : (
                        'your phone'
                    )}
                    .{'\n'}Enter it below to verify your account
                </Text>

                <View style={styles.otpContainer}>
                    <OTPInput
                        value={otpCode}
                        onChange={setOtpCode}
                        length={6}
                    />
                </View>

                {/* ── Resend timer ── */}
                <View style={styles.resendContainer}>
                    {secondsLeft > 0 && (
                        <Text style={styles.resendTimer}>
                            You can resend the code in{' '}
                            <Text style={styles.resendTimerBold}>{formatTime(secondsLeft)}</Text>
                        </Text>
                    )}
                    <TouchableOpacity
                        onPress={handleResendOTP}
                        disabled={secondsLeft > 0}
                        activeOpacity={0.7}
                    >
                        <Text style={[
                            styles.resendLink,
                            secondsLeft > 0 && styles.resendLinkDisabled,
                        ]}>
                            Resend Code
                        </Text>
                    </TouchableOpacity>
                </View>
                {/* ── Footer ── */}
                <View style={[styles.footer, { paddingBottom: insets.bottom + 6 }]}>
                    <NextButton onPress={handleVerify} disabled={!isFilled} />
                </View>
            </KeyboardAwareScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },

    /* ── Header ── */
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        gap: 23,

    },
    progressContainer: {
        flex: 1,
        paddingEnd: 11,
    },
    progressBar: {
        height: 10,
    },
    stepText: {
        ...Typography.body,
        fontFamily: Fonts.semiBold,
        color: Colors.textSecondary,
    },

    /* ── Content ── */
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: Layout.screenPaddingHorizontal,
        paddingTop: 37,
        alignItems: 'center',
        flexGrow: 1,
    },
    title: {
        ...Typography.h1,
        color: Colors.text,
        textAlign: 'center',
        marginTop: 24,

    },
    subtitle: {
        ...Typography.subtitle,
        color: Colors.textSecondary,
        marginTop: 12,
        textAlign: 'center',
    },
    phoneNumber: {
        ...Typography.subtitleSemiBold,
        color: Colors.textTertiary,
    },
    otpContainer: {
        marginTop: 32,
        width: '100%',
    },

    /* ── Resend ── */
    resendContainer: {
        marginTop: 32,
        alignItems: 'center',
    },
    resendTimer: {
        ...Typography.small,
        color: Colors.text,
        textAlign: 'center',
    },
    resendTimerBold: {
        ...Typography.small,
        fontFamily: Fonts.semiBold,
        color: Colors.text,
    },
    resendLink: {
        ...Typography.small,
        fontFamily: Fonts.semiBold,
        color: Colors.primary,
        textAlign: 'center',
    },
    resendLinkDisabled: {
        opacity: 0.5,
    },

    footer: {
        alignItems: 'center',
        paddingHorizontal: Layout.screenPaddingHorizontal,
        paddingTop: 48,
    },

    dotsPattern: {
        position: 'absolute',
        left: -61,
        top: -206,
        width: 514,
        height: 514,
        zIndex: 0,
    },

});
