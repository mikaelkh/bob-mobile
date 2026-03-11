import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { all, findOne } from 'country-codes-list';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useMemo, useState } from 'react';
import {
    Dimensions,
    Image,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackParamList } from '../../App';
import ArrowIcon from '../../assets/svgs/ArrowIcon';
import HelpIcon from '../../assets/svgs/HelpIcon';
import SelectBottomSheet from '../components/Sheets/SelectBottomSheet';
import CountryCodePicker, {
    type Country,
} from '../components/UI/CountryCodePicker';
import Input from '../components/UI/Input';
import NextButton from '../components/UI/NextButton';
import { Colors } from '../constants/colors';
import { Fonts } from '../constants/fonts';
import { Layout } from '../constants/layout';
import { Typography } from '../constants/typography';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const defaultCountry = findOne('countryCode', 'LB') as Country;
const allCountries = all() as Country[];

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_HEIGHT = 270;

export default function LoginScreen({ navigation }: Props) {
    const insets = useSafeAreaInsets();
    const [phone, setPhone] = useState('');
    const [country, setCountry] = useState<Country>(defaultCountry);
    const [showCountryPicker, setShowCountryPicker] = useState(false);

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
            <StatusBar barStyle="light-content" />
            {/* ── Background image section ── */}
            <View style={styles.imageWrapper}>
                <Image
                    source={require('../../assets/images/bg-login.webp')}
                    style={styles.bgImage}
                    resizeMode="stretch"

                />
                {/* Gradient fade at bottom of image */}

                {/* TODO check the linear gradient */}
                <LinearGradient
                    colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.3)']}
                    style={styles.imageFade}
                />
            </View>

            {/* ── Header ── */}
            <View style={[styles.header, { paddingTop: insets.top }]}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.headerButton}
                    activeOpacity={0.7}
                >
                    <ArrowIcon width={24} height={24} color="white" dir="left" />
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.headerButton, styles.helpButton]}
                    activeOpacity={1}
                    disabled
                >
                    <HelpIcon width={24} height={24} color="white" />
                </TouchableOpacity>
            </View>

            {/* ── Content area ── */}
            <View style={styles.content}>
                {/* ── Dots pattern overlay ── */}
                <View pointerEvents='none' style={styles.dotsPattern}>
                    <Image
                        source={require('../../assets/images/bg-dots-pattern.png')}
                        style={{ width: '100%', height: '100%' }}
                        resizeMode='cover'
                    />
                </View>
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
                        value={phone}
                        onChangeText={setPhone}
                        style={styles.phoneInput}
                    />
                </View>
            </View>

            {/* ── Footer ── */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
                <View style={styles.footerTextContainer}>
                    <Text style={styles.footerText}>
                        Having trouble getting in?{' '}
                    </Text>
                    <TouchableOpacity activeOpacity={0.8}>
                        <Text style={styles.footerLink}>Get Help</Text>
                    </TouchableOpacity>
                </View>

                <NextButton onPress={() => navigation.navigate('OTPVerification')} />
            </View>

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
        // height: IMAGE_HEIGHT * 1.6,
        position: 'absolute',
        top: 74,
        transform: [{ translateY: -(IMAGE_HEIGHT) / 2 }], // 
    },
    imageFade: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 50,
    },

    /* ── Dots pattern ── */
    dotsPattern: {
        position: 'absolute',
        left: -308,
        bottom: 10,
        width: 514,
        height: 514,
        zIndex: 0,
        // backgroundColor: 'red',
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
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    helpButton: {
        opacity: 0.5,
    },

    /* ── Content ── */
    content: {
        flex: 1,
        paddingHorizontal: Layout.screenPaddingHorizontal,
        paddingTop: 44,
        backgroundColor: Colors.background,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: -24,
        zIndex: 5,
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
        paddingHorizontal: Layout.screenPaddingHorizontal,
        paddingTop: 16,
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
        color: '#FFFFFF',
    },
    callingCode: {
        fontSize: 16,
        color: '#8E8E93',
    },
});
