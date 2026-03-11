import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useRef, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { KeyboardAwareScrollView, KeyboardStickyView } from 'react-native-keyboard-controller';
import Animated, { interpolateColor, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import InfoBadgeIcon from '../../assets/svgs/InfoBadgeIcon';
import BackButton from '../components/UI/BackButton';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import ProgressBar from '../components/UI/ProgressBar';
import Select from '../components/UI/Select';
import { Colors } from '../constants/colors';
import { Layout } from '../constants/layout';
import { Typography } from '../constants/typography';
import type { RootStackParamList } from '../navigation/types';

import {
    BLOOD_TYPE_OPTIONS,
    DAY_OPTIONS,
    GENDER_OPTIONS,
    MARITAL_STATUS_OPTIONS,
    MONTH_OPTIONS,
    PLACE_OF_BIRTH_OPTIONS,
    YEAR_OPTIONS,
} from '../constants/FakeData';
import { Fonts } from '../constants/fonts';

interface FormState {
    firstName: string;
    lastName: string;
    fatherName: string;
    motherName: string;
    placeOfBirth: string;
    dobDay: string;
    dobMonth: string;
    dobYear: string;
    idNumber: string;
    doiDay: string;
    doiMonth: string;
    doiYear: string;
    gender: string;
    maritalStatus: string;
    spouseName: string;
    registryNumber: string;
    locality: string;
    governorate: string;
    district1: string;
    district2: string;
    bloodType: string;
}

const initialFormState: FormState = {
    firstName: '',
    lastName: '',
    fatherName: '',
    motherName: '',
    placeOfBirth: '',
    dobDay: '',
    dobMonth: '',
    dobYear: '',
    idNumber: '',
    doiDay: '',
    doiMonth: '',
    doiYear: '',
    gender: '',
    maritalStatus: '',
    spouseName: '',
    registryNumber: '',
    locality: '',
    governorate: '',
    district1: '',
    district2: '',
    bloodType: '',
};

type Props = NativeStackScreenProps<RootStackParamList, 'VerifyInformation'>;

export default function VerifyInformationScreen({ navigation }: Props) {
    const insets = useSafeAreaInsets();
    const scrollY = useSharedValue(0);

    /* ── Form state ── */
    const [form, setForm] = useState<FormState>(initialFormState);
    const updateField = useCallback(
        (field: keyof FormState) => (value: string) =>
            setForm((prev) => ({ ...prev, [field]: value })),
        []
    );

    /* ── Refs for sequential focus ── */
    const lastNameRef = useRef<TextInput>(null);
    const fatherNameRef = useRef<TextInput>(null);
    const motherNameRef = useRef<TextInput>(null);
    const idNumberRef = useRef<TextInput>(null);
    const spouseNameRef = useRef<TextInput>(null);
    const registryNumberRef = useRef<TextInput>(null);
    const localityRef = useRef<TextInput>(null);
    const governorateRef = useRef<TextInput>(null);
    const district1Ref = useRef<TextInput>(null);
    const district2Ref = useRef<TextInput>(null);

    /* ── Header animation ── */
    const headerAnimatedStyle = useAnimatedStyle(() => ({
        backgroundColor: interpolateColor(
            scrollY.value,
            [0, 40],
            ['transparent', Colors.secondaryBackground],
        ),
    }));

    const backButtonAnimatedStyle = useAnimatedStyle(() => ({
        backgroundColor: interpolateColor(
            scrollY.value,
            [0, 45],
            [Colors.overlayLight, 'transparent'],
        ),
    }));

    const scrollHandler = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollY.value = event.contentOffset.y;
        },
    });

    return (
        <View style={styles.container}>
            {/* ── Header ── */}
            <Animated.View style={[styles.header, { paddingTop: insets.top, paddingBottom: 10 }, headerAnimatedStyle]}>
                <BackButton onPress={() => navigation.goBack()} style={backButtonAnimatedStyle} />

                <View style={styles.progressContainer}>
                    <ProgressBar progress={1} style={styles.progressBar} />
                </View>

                <Text style={styles.stepText}>2/2</Text>
            </Animated.View>

            <KeyboardAwareScrollView
                style={styles.scrollView}
                contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 38 }]}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps='handled'
                onScroll={scrollHandler}
                scrollEventThrottle={16}
                bottomOffset={200}
            >
                {/* ── Dots pattern overlay ── */}
                <View pointerEvents='none' style={styles.dotsPattern}>
                    <Image
                        source={require('../../assets/images/bg-dots-pattern.png')}
                        style={{ width: '100%', height: '100%' }}
                        resizeMode='cover'
                    />
                </View>

                {/* ── Hero ── */}
                <View style={styles.content}>
                    <View>
                        <InfoBadgeIcon width={60} height={60} />
                    </View>

                    <Text style={styles.title}>Verify your information</Text>
                    <Text style={styles.subtitle}>
                        Take a moment to verify your information and update any necessary fields
                    </Text>
                </View>

                {/* ── Form ── */}
                <View style={styles.form}>
                    {/* ── Front Of ID ── */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Front Of ID</Text>

                        <View style={styles.fields}>
                            <Input
                                label="First Name"
                                placeholder="First Name"
                                value={form.firstName}
                                onChangeText={updateField('firstName')}
                                returnKeyType="next"
                                submitBehavior="submit"
                                onSubmitEditing={() => lastNameRef.current?.focus()}
                            />
                            <Input
                                ref={lastNameRef}
                                label="Last Name"
                                placeholder="Last Name"
                                value={form.lastName}
                                onChangeText={updateField('lastName')}
                                returnKeyType="next"
                                submitBehavior="submit"
                                onSubmitEditing={() => fatherNameRef.current?.focus()}
                            />
                            <Input
                                ref={fatherNameRef}
                                label="Father's Name"
                                placeholder="Father's Name"
                                value={form.fatherName}
                                onChangeText={updateField('fatherName')}
                                returnKeyType="next"
                                submitBehavior="submit"
                                onSubmitEditing={() => motherNameRef.current?.focus()}
                            />
                            <Input
                                ref={motherNameRef}
                                label="Mother's First and Last Name"
                                placeholder="Mother's First and Last Name"
                                value={form.motherName}
                                onChangeText={updateField('motherName')}
                                returnKeyType="done"
                                submitBehavior="blurAndSubmit"
                            />
                            <Select
                                label="Place of Birth"
                                placeholder="Place of Birth"
                                title="Place of Birth"
                                options={PLACE_OF_BIRTH_OPTIONS}
                                value={form.placeOfBirth}
                                onValueChange={updateField('placeOfBirth')}
                            />

                            {/* ── Date of Birth ── */}
                            <View style={styles.dateRow}>
                                <Text style={styles.dateLabel}>Date of Birth</Text>
                                <View style={styles.dateFields}>
                                    <View style={styles.dateFieldSmall}>
                                        <Select placeholder="DD" title="Day" options={DAY_OPTIONS} value={form.dobDay} onValueChange={updateField('dobDay')} centerOptions />
                                    </View>
                                    <View style={styles.dateFieldSmall}>
                                        <Select placeholder="M" title="Month" options={MONTH_OPTIONS} value={form.dobMonth} onValueChange={updateField('dobMonth')} centerOptions />
                                    </View>
                                    <View style={styles.dateFieldLarge}>
                                        <Select placeholder="YYYY" title="Year" options={YEAR_OPTIONS} value={form.dobYear} onValueChange={updateField('dobYear')} centerOptions />
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>

                    <View style={styles.sectionDivider} />

                    {/* ── Verify Your ID Details ── */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Verify Your ID Details</Text>

                        <View style={styles.fields}>
                            <Input
                                ref={idNumberRef}
                                label="ID Number"
                                placeholder="ID Number"
                                value={form.idNumber}
                                onChangeText={updateField('idNumber')}
                                returnKeyType="done"
                                submitBehavior="blurAndSubmit"
                            />

                            {/* ── Date of Issue ── */}
                            <View style={styles.dateRow}>
                                <Text style={styles.dateLabel}>Date of Issue</Text>
                                <View style={styles.dateFields}>
                                    <View style={styles.dateFieldSmall}>
                                        <Select placeholder="DD" title="Day" options={DAY_OPTIONS} value={form.doiDay} onValueChange={updateField('doiDay')} centerOptions />
                                    </View>
                                    <View style={styles.dateFieldSmall}>
                                        <Select placeholder="M" title="Month" options={MONTH_OPTIONS} value={form.doiMonth} onValueChange={updateField('doiMonth')} centerOptions />
                                    </View>
                                    <View style={styles.dateFieldLarge}>
                                        <Select placeholder="YYYY" title="Year" options={YEAR_OPTIONS} value={form.doiYear} onValueChange={updateField('doiYear')} centerOptions />
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>

                    <View style={styles.sectionDivider} />

                    {/* ── Back Of ID ── */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Back Of ID</Text>

                        <View style={styles.fields}>
                            <Select
                                label="Gender"
                                placeholder="Gender"
                                title="Gender"
                                options={GENDER_OPTIONS}
                                value={form.gender}
                                onValueChange={updateField('gender')}
                            />
                            <Select
                                label="Marital Status"
                                placeholder="Marital Status"
                                title="Marital Status"
                                options={MARITAL_STATUS_OPTIONS}
                                value={form.maritalStatus}
                                onValueChange={updateField('maritalStatus')}
                                onDone={() => spouseNameRef.current?.focus()}
                            />
                            <Input
                                ref={spouseNameRef}
                                label="Spouse First and Last Name"
                                placeholder="Spouse First and Last Name"
                                value={form.spouseName}
                                onChangeText={updateField('spouseName')}
                                returnKeyType="next"
                                submitBehavior="submit"
                                onSubmitEditing={() => registryNumberRef.current?.focus()}
                            />
                            <Input
                                ref={registryNumberRef}
                                label="Registry Number"
                                placeholder="Registry Number"
                                value={form.registryNumber}
                                onChangeText={updateField('registryNumber')}
                                returnKeyType="next"
                                submitBehavior="submit"
                                onSubmitEditing={() => localityRef.current?.focus()}
                            />
                            <Input
                                ref={localityRef}
                                label="Locality / Village"
                                placeholder="Locality / Village"
                                value={form.locality}
                                onChangeText={updateField('locality')}
                                returnKeyType="next"
                                submitBehavior="submit"
                                onSubmitEditing={() => governorateRef.current?.focus()}
                            />
                            <Input
                                ref={governorateRef}
                                label="Governorate"
                                placeholder="Governorate"
                                value={form.governorate}
                                onChangeText={updateField('governorate')}
                                returnKeyType="next"
                                submitBehavior="submit"
                                onSubmitEditing={() => district1Ref.current?.focus()}
                            />
                            <Input
                                ref={district1Ref}
                                label="District"
                                placeholder="District"
                                value={form.district1}
                                onChangeText={updateField('district1')}
                                returnKeyType="next"
                                submitBehavior="submit"
                                onSubmitEditing={() => district2Ref.current?.focus()}
                            />
                            <Input
                                ref={district2Ref}
                                label="District"
                                placeholder="District"
                                value={form.district2}
                                onChangeText={updateField('district2')}
                                returnKeyType="done"
                                submitBehavior="blurAndSubmit"
                            />
                            <Select
                                label="Blood Type"
                                placeholder="Blood Type"
                                title="Blood Type"
                                options={BLOOD_TYPE_OPTIONS}
                                value={form.bloodType}
                                onValueChange={updateField('bloodType')}
                            />
                        </View>
                    </View>
                </View>
            </KeyboardAwareScrollView>

            {/* ── Footer ── */}
            <KeyboardStickyView offset={{ closed: 0, opened: 12 }} style={{ zIndex: 10 }}>
                <View style={[styles.footer, { paddingBottom: insets.bottom + 10 }]}>
                    <Button variant='primary' onPress={() => { }}>
                        Continue
                    </Button>
                </View>
            </KeyboardStickyView>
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
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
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

    /* ── ScrollView ── */
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 24,
    },

    /* ── Content ── */
    content: {
        paddingHorizontal: Layout.screenPaddingHorizontal,
        paddingTop: 36,
        alignItems: 'center',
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

    /* ── Form ── */
    form: {
        marginTop: 32,
        paddingHorizontal: Layout.screenPaddingHorizontal,
        gap: 32,
    },
    section: {
        gap: 16,
    },
    sectionDivider: {
        height: 1,
        backgroundColor: Colors.border,
        marginTop: 6
    },
    sectionTitle: {
        ...Typography.h3,
        color: Colors.text,
    },
    fields: {
        gap: 24,
    },

    /* ── Date row ── */
    dateRow: {
        gap: 8,
    },
    dateLabel: {
        ...Typography.label,
        color: Colors.placeholder,
    },
    dateFields: {
        flexDirection: 'row',
        gap: 8,
    },
    dateFieldSmall: {
        flex: 1,
    },
    dateFieldLarge: {
        flex: 2,
    },

    /* ── Footer ── */
    footer: {
        backgroundColor: Colors.secondaryBackground,
        paddingHorizontal: Layout.screenPaddingHorizontal,
        paddingVertical: 25,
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
