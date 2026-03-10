import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { all, findOne } from 'country-codes-list';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { RootStackParamList } from '../../App';
import SelectBottomSheet from '../components/Sheets/SelectBottomSheet';
import Button from '../components/UI/Button';
import CountryCodePicker, { type Country } from '../components/UI/CountryCodePicker';
import Input from '../components/UI/Input';
import { Fonts } from '../constants/fonts';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const defaultCountry = findOne('countryCode', 'LB') as Country;
const allCountries = all() as Country[];

export default function LoginScreen({ navigation }: Props) {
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
            <Text style={styles.title}>Login Screen</Text>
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

            <Button onPress={() => navigation.navigate('OTPVerification')}>
                Next
            </Button>

            {showCountryPicker && (
                <SelectBottomSheet<Country>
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
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 24,
        fontFamily: Fonts.bold,
        marginBottom: 32,
    },
    phoneRow: {
        flexDirection: 'row',
        gap: 10,
        width: '100%',
        marginBottom: 24,
    },
    phoneInput: {
        flex: 1,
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
        fontFamily: Fonts.regular,
    },
    countryName: {
        flex: 1,
        fontSize: 16,
        color: '#FFFFFF',
        fontFamily: Fonts.regular,
    },
    callingCode: {
        fontSize: 16,
        color: '#8E8E93',
        fontFamily: Fonts.regular,
    },
});
