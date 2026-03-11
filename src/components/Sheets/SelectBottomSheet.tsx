import {
    BottomSheetBackdrop,
    BottomSheetFlatList,
    BottomSheetModal,
    BottomSheetTextInput,
} from '@gorhom/bottom-sheet';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { Fonts } from '../../constants/fonts';

interface SelectBottomSheetProps<T> {
    /** The list of items to display */
    data: T[];
    /** Called when an item is selected */
    onSelect: (item: T) => void;
    /** Called when the sheet is dismissed */
    onClose: () => void;
    /** Whether the sheet is visible (controls present/dismiss) */
    visible?: boolean;
    /** Title displayed at the top of the sheet */
    title?: string;
    /** Placeholder text for the search input */
    searchPlaceholder?: string;
    /** Extract unique key from an item */
    keyExtractor: (item: T, index: number) => string;
    /** Render the content of each row */
    renderItem: (item: T) => React.ReactElement;
    /** Filter items based on search query — return true to keep the item */
    filterFn?: (item: T, query: string) => boolean;
    /** Snap points for the bottom sheet */
    snapPoints?: string[];
    /** Whether to show the search input (default: true) */
    searchable?: boolean;
    /** Whether to center the option text */
    centerOptions?: boolean;
}

export default function SelectBottomSheet<T>({
    data,
    onSelect,
    onClose,
    visible = false,
    title = 'Select',
    searchPlaceholder = 'Search...',
    keyExtractor,
    renderItem,
    filterFn,
    snapPoints: customSnapPoints,
    searchable = true,
    centerOptions = false,
}: SelectBottomSheetProps<T>) {
    const bottomSheetRef = useRef<BottomSheetModal>(null);
    const [search, setSearch] = useState('');
    const insets = useSafeAreaInsets();

    const snapPoints = useMemo(
        () => customSnapPoints ?? ['70%', '90%'],
        [customSnapPoints]
    );

    useEffect(() => {
        if (visible) {
            Keyboard.dismiss();
            bottomSheetRef.current?.present();
        } else {
            bottomSheetRef.current?.dismiss();
        }
    }, [visible]);

    const filtered = useMemo(() => {
        if (!search || !filterFn) return data;
        const q = search.toLowerCase();
        return data.filter((item) => filterFn(item, q));
    }, [search, data, filterFn]);

    const handleSelect = useCallback(
        (item: T) => {
            onSelect(item);
            setSearch('');
            bottomSheetRef.current?.dismiss();
        },
        [onSelect]
    );

    const handleDismiss = useCallback(() => {
        onClose();
        setSearch('');
    }, [onClose]);

    const renderBackdrop = useCallback(
        (props: any) => (
            <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1}
                appearsOnIndex={0}
            />
        ),
        []
    );

    const renderRow = useCallback(
        ({ item }: { item: T }) => (
            <TouchableOpacity
                style={[styles.row, centerOptions && { justifyContent: 'center' }]}
                onPress={() => handleSelect(item)}
            >
                {renderItem(item)}
            </TouchableOpacity>
        ),
        [handleSelect, renderItem, centerOptions]
    );

    return (
        <BottomSheetModal
            ref={bottomSheetRef}
            index={0}
            snapPoints={snapPoints}
            topInset={insets.top}
            enablePanDownToClose
            enableOverDrag={true}
            enableDynamicSizing={false}
            // keyboardBehavior="interactive"
            // keyboardBlurBehavior="restore"
            onDismiss={handleDismiss}
            backgroundStyle={styles.sheetBackground}
            handleIndicatorStyle={styles.handleIndicator}
            backdropComponent={renderBackdrop}
        >
            <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                <TouchableOpacity onPress={() => bottomSheetRef.current?.dismiss()}>
                    <Text style={styles.closeButton}>Close</Text>
                </TouchableOpacity>
            </View>
            {searchable && (
                <View style={styles.searchContainer}>
                    <BottomSheetTextInput
                        placeholder={searchPlaceholder}
                        placeholderTextColor={Colors.placeholder}
                        value={search}
                        onChangeText={setSearch}
                        style={styles.searchInput}
                        autoCorrect={false}
                    />
                </View>
            )}
            <BottomSheetFlatList
                data={filtered}
                keyExtractor={keyExtractor}
                renderItem={renderRow}
                keyboardShouldPersistTaps="handled"
                ItemSeparatorComponent={Separator}
                contentContainerStyle={{ paddingBottom: insets.bottom }}
                showsVerticalScrollIndicator={false}
            />
        </BottomSheetModal>
    );
}

const Separator = () => <View style={styles.separator} />;

const styles = StyleSheet.create({
    sheetBackground: {
        backgroundColor: Colors.background,
    },
    handleIndicator: {
        backgroundColor: Colors.placeholder,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 12,
    },
    title: {
        fontSize: 20,
        fontFamily: Fonts.bold,
        color: Colors.text,
    },
    closeButton: {
        fontSize: 16,
        fontFamily: Fonts.medium,
        color: Colors.primary,
    },
    searchContainer: {
        paddingHorizontal: 20,
        marginBottom: 12,
    },
    searchInput: {
        height: 44,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 8,
        backgroundColor: Colors.inputBackground,
        color: Colors.text,
        fontSize: 16,
        fontFamily: Fonts.regular,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 20,
        gap: 12,
    },
    separator: {
        height: 1,
        backgroundColor: Colors.border,
        marginHorizontal: 20,
    },
});
