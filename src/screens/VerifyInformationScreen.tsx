import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { RootStackParamList } from '../../App';
import { Fonts } from '../constants/fonts';

type Props = NativeStackScreenProps<RootStackParamList, 'VerifyInformation'>;

export default function VerifyInformationScreen({ navigation }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Verify Your Information Screen</Text>
            <TouchableOpacity
                style={styles.button}
                onPress={() => Alert.alert('Done', 'Verification complete!')}
            >
                <Text style={styles.buttonText}>Done</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontFamily: Fonts.bold,
        marginBottom: 32,
    },
    button: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 32,
        paddingVertical: 14,
        borderRadius: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontFamily: Fonts.semiBold,
    },
});
