import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { findOne } from 'country-codes-list';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { RootStackParamList } from '../../App';
import Button from '../components/Button';
import CountryCodePicker, { type Country } from '../components/CountryCodePicker';
import CountrySelectorModal from '../components/CountrySelectorModal';
import Input from '../components/Input';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const defaultCountry = findOne('countryCode', 'LB') as Country;

export default function LoginScreen({ navigation }: Props) {
    const [phone, setPhone] = useState('');
    const [country, setCountry] = useState<Country>(defaultCountry);
    const [showCountryPicker, setShowCountryPicker] = useState(false);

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

            <CountrySelectorModal
                visible={showCountryPicker}
                onClose={() => setShowCountryPicker(false)}
                onSelect={(selected) => {
                    setCountry(selected);
                    setShowCountryPicker(false);
                }}
            />
            <Button onPress={() => navigation.navigate('OTPVerification')}>
                Next
            </Button>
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
        fontWeight: 'bold',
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

});
