import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { all, findOne } from 'country-codes-list';
import { LinearGradient } from 'expo-linear-gradient';
import { AsYouType, isValidPhoneNumber, type CountryCode } from 'libphonenumber-js';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
    Dimensions,
    Image,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HelpIcon from '../../assets/svgs/HelpIcon';
import SelectBottomSheet from '../components/Sheets/SelectBottomSheet';
import BackButton from '../components/UI/BackButton';
import CountryCodePicker, {
    type Country,
} from '../components/UI/CountryCodePicker';
import DotsPattern from '../components/UI/DotsPattern';
import Input from '../components/UI/Input';
import NextButton from '../components/UI/NextButton';
import { Colors } from '../constants/colors';
import { Fonts } from '../constants/fonts';
import { Layout } from '../constants/layout';
import { Typography } from '../constants/typography';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const defaultCountry = findOne('countryCode', 'LB') as Country;
const allCountries = all() as Country[];

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_HEIGHT = 270;

export default function LoginScreen({ navigation }: Props) {
    const insets = useSafeAreaInsets();
    const [phone, setPhone] = useState('');
    const [formattedPhone, setFormattedPhone] = useState('');
    const [country, setCountry] = useState<Country>(defaultCountry);
    const [showCountryPicker, setShowCountryPicker] = useState(false);
    const [phoneError, setPhoneError] = useState('');
    const phoneInputRef = useRef<TextInput>(null);

    const phoneRef = useRef(phone);
    phoneRef.current = phone;
    const formattedPhoneRef = useRef(formattedPhone);
    formattedPhoneRef.current = formattedPhone;

    const handlePhoneChange = useCallback((text: string) => {
        let digits = text.replace(/[^\d]/g, '');

        // If the text got shorter (user is deleting) but the digit count
        // didn't change, a formatting character (e.g. parenthesis) was removed.
        // Drop one more digit so the deletion feels natural.
        if (text.length < formattedPhoneRef.current.length && digits.length === phoneRef.current.length && digits.length > 0) {
            digits = digits.slice(0, -1);
        }

        setPhone(digits);
        if (phoneError) setPhoneError('');
        const formatter = new AsYouType(country.countryCode as CountryCode);
        setFormattedPhone(formatter.input(digits));
    }, [country.countryCode, phoneError]);

    const countryRenderItem = useMemo(
        () => (item: Country) => (
            <>
                <View style={styles.flagContainer}>
                    <Text style={styles.flag}>{item.flag}</Text>
                </View>
                <Text style={styles.countryName} numberOfLines={1}>
                    {item.countryNameEn}
                </Text>
                <Text style={styles.callingCode}>
                    +{item.countryCallingCode}
                </Text>
            </>
        ),
        []
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />



            {/* ── Header (stays fixed) ── */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <BackButton disabled />

                <TouchableOpacity
                    style={styles.headerButton}
                    activeOpacity={1}
                    disabled
                >
                    <HelpIcon width={24} height={24} color="white" />
                </TouchableOpacity>
            </View>

            {/* ── Dots pattern overlay ── */}
            <DotsPattern style={styles.dotsPattern} />

            {/* ── Entire scrollable layout ── */}
            <KeyboardAwareScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                bottomOffset={phoneError ? 170 : 150}
                keyboardShouldPersistTaps="handled"
                bounces={false}
                overScrollMode="never"
                showsVerticalScrollIndicator={false}
            >
                {/* ── Background image section ── */}
                <View style={styles.imageWrapper}>
                    <Image
                        source={require('../../assets/images/bg-login.webp')}
                        style={styles.bgImage}
                        resizeMode="stretch"
                    />
                    <LinearGradient
                        colors={['rgba(27,25,26,0)', '#1B191A']}
                        locations={[0, 0.4659]}
                        style={styles.imageFade}
                    />
                </View>

                {/* ── Content area ── */}
                <View style={styles.content}>
                    {/* Rounded corner cap over the image */}
                    <View style={styles.contentTop} />
                    <Text style={styles.welcomeTitle}>Welcome To BOB Finance</Text>
                    <Text style={styles.subtitle}>
                        Please enter your mobile number to login into your account or
                        start your registration process
                    </Text>

                    <View style={styles.phoneRow}>
                        <CountryCodePicker
                            country={country}
                            onPress={() => setShowCountryPicker(true)}
                        />
                        <Input
                            placeholder="Enter your phone"
                            keyboardType="phone-pad"
                            value={formattedPhone}
                            onChangeText={handlePhoneChange}
                            ref={phoneInputRef}
                            containerStyle={styles.phoneInput}
                            error={phoneError || undefined}
                        />
                    </View>

                    {/* ── Footer ── */}
                    <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
                        <View style={styles.footerTextContainer}>
                            <Text style={styles.footerText}>
                                Having trouble getting in?{' '}
                            </Text>
                            <TouchableOpacity activeOpacity={0.8}>
                                <Text style={styles.footerLink}>Get Help</Text>
                            </TouchableOpacity>
                        </View>

                        <NextButton onPress={() => {
                            const fullNumber = `+${country.countryCallingCode}${phone}`;
                            if (!isValidPhoneNumber(fullNumber, country.countryCode as CountryCode)) {
                                setPhoneError('Invalid phone number');
                                return;
                            }
                            navigation.navigate('OTPVerification', { phoneNumber: fullNumber, countryCode: country.countryCode });
                        }} />
                    </View>
                </View>
            </KeyboardAwareScrollView>

            {/* ── Country picker bottom sheet ── */}
            <SelectBottomSheet<Country>
                visible={showCountryPicker}
                data={allCountries}
                title="Select Country"
                searchPlaceholder="Search country..."
                keyExtractor={(item, index) =>
                    `${item.countryCode}-${index}`
                }
                renderItem={countryRenderItem}
                filterFn={(item, query) =>
                    item.countryNameEn.toLowerCase().includes(query) ||
                    item.countryCallingCode.includes(query)
                }
                onSelect={(selected) => {
                    setCountry(selected);
                    setShowCountryPicker(false);
                    setTimeout(() => phoneInputRef.current?.focus(), 300);
                }}
                onClose={() => setShowCountryPicker(false)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },

    /* ── Background image ── */
    imageWrapper: {
        width: SCREEN_WIDTH,
        height: IMAGE_HEIGHT,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    bgImage: {
        width: SCREEN_WIDTH,
        position: 'absolute',
        top: 74,
        transform: [{ translateY: -(IMAGE_HEIGHT) / 2 }],
    },
    imageFade: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 188,
        bottom: 0,
        height: 393,
    },

    /* ── Dots pattern ── */
    dotsPattern: {
        left: -311,
        top: 287,
    },

    /* ── Header ── */
    header: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        zIndex: 10,
    },
    headerButton: {
        width: 38,
        height: 38,
        alignItems: 'center',
        justifyContent: 'center',
    },

    /* ── Scroll content ── */
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },

    /* ── Content ── */
    content: {
        paddingHorizontal: Layout.screenPaddingHorizontal,
        paddingTop: 44,
        marginTop: -24,
        flexGrow: 1,
    },
    contentTop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 44,
        backgroundColor: Colors.background,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    welcomeTitle: {
        ...Typography.h1,
        color: Colors.text,
        textAlign: 'center'
    },
    subtitle: {
        ...Typography.subtitle,
        color: Colors.textSecondary,
        marginTop: 12,
        textAlign: 'center'
    },
    phoneRow: {
        flexDirection: 'row',
        gap: 10,
        width: '100%',
        marginTop: 31
    },
    phoneInput: {
        flex: 1,
    },

    /* ── Footer ── */
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 65,
    },
    footerTextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
    },
    footerText: {
        ...Typography.small,
        color: Colors.text,
    },
    footerLink: {
        ...Typography.small,
        fontFamily: Fonts.semiBold,
        color: Colors.primary,
    },


    /* ── Country picker list items ── */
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
    countryName: {
        flex: 1,
        fontSize: 16,
        color: Colors.text,
    },
    callingCode: {
        fontSize: 16,
        color: Colors.textSecondary,
    },
});
