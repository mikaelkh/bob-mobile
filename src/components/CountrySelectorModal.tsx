import { all } from 'country-codes-list';
import React, { useMemo, useState } from 'react';
import {
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Colors } from '../constants/colors';
import type { Country } from './CountryCodePicker';
import Input from './Input';

const allCountries = all() as Country[];

interface CountrySelectorModalProps {
    visible: boolean;
    onClose: () => void;
    onSelect: (country: Country) => void;
}

export default function CountrySelectorModal({
    visible,
    onClose,
    onSelect,
}: CountrySelectorModalProps) {
    const [search, setSearch] = useState('');

    const filtered = useMemo(() => {
        if (!search) return allCountries;
        const q = search.toLowerCase();
        return allCountries.filter(
            (c) =>
                c.countryNameEn.toLowerCase().includes(q) ||
                c.countryCallingCode.includes(q)
        );
    }, [search]);

    const handleSelect = (country: Country) => {
        onSelect(country);
        setSearch('');
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            presentationStyle="pageSheet"
            onRequestClose={onClose}
        >
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>Select Country</Text>
                    <TouchableOpacity onPress={onClose}>
                        <Text style={styles.closeButton}>Close</Text>
                    </TouchableOpacity>
                </View>
                <Input
                    placeholder="Search country..."
                    value={search}
                    onChangeText={setSearch}
                    autoFocus
                    style={styles.searchInput}
                />
                <FlatList
                    data={filtered}
                    keyExtractor={(item, index) => `${item.countryCode}-${index}`}
                    keyboardShouldPersistTaps="handled"
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.row}
                            onPress={() => handleSelect(item)}
                        >
                            <View style={styles.flagContainer}>
                                <Text style={styles.flag}>{item.flag}</Text>
                            </View>
                            <Text style={styles.countryName} numberOfLines={1}>
                                {item.countryNameEn}
                            </Text>
                            <Text style={styles.callingCode}>
                                +{item.countryCallingCode}
                            </Text>
                        </TouchableOpacity>
                    )}
                    ItemSeparatorComponent={() => <View style={styles.separator} />}
                />
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingTop: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.text,
    },
    closeButton: {
        fontSize: 16,
        color: Colors.primary,
    },
    searchInput: {
        marginHorizontal: 20,
        marginBottom: 12,
        width: 'auto',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 20,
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
    countryName: {
        flex: 1,
        fontSize: 16,
        color: Colors.text,
    },
    callingCode: {
        fontSize: 16,
        color: Colors.placeholder,
    },
    separator: {
        height: 1,
        backgroundColor: Colors.border,
        marginHorizontal: 20,
    },
});
