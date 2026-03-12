import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    type StyleProp,
    type ViewStyle,
} from 'react-native';
import ChevronIcon from '../../../assets/svgs/ChevronIcon';
import { Colors } from '../../constants/colors';
import { Fonts } from '../../constants/fonts';
import { Typography } from '../../constants/typography';
import SelectBottomSheet from '../Sheets/SelectBottomSheet';

export interface SelectOption {
    label: string;
    value: string;
}

interface SelectProps {
    label?: string;
    options: SelectOption[];
    value?: string;
    placeholder?: string;
    onValueChange?: (value: string) => void;
    onDone?: () => void;
    centerOptions?: boolean;
    style?: StyleProp<ViewStyle>;
    title?: string;
}

const Select: React.FC<SelectProps> = ({
    label,
    options,
    value,
    placeholder = 'Select...',
    onValueChange,
    onDone,
    centerOptions,
    style,
    title = 'Select',
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const selectedOption = options.find((opt) => opt.value === value);

    return (
        <>
            <View style={styles.container}>
                {label && <Text style={styles.label}>{label}</Text>}
                <TouchableOpacity
                    activeOpacity={0.7}
                    style={[styles.select, style]}
                    onPress={() => setIsOpen(true)}
                >
                    <Text
                        style={[
                            styles.selectText,
                            !selectedOption && styles.placeholderText,
                        ]}
                        numberOfLines={1}
                    >
                        {selectedOption?.label ?? placeholder}
                    </Text>
                    <ChevronIcon color={Colors.text} />
                </TouchableOpacity>
            </View>

            <SelectBottomSheet<SelectOption>
                visible={isOpen}
                data={options}
                title={title}
                searchable={false}
                centerOptions={centerOptions}
                snapPoints={['50%', '80%']}
                keyExtractor={(item) => item.value}
                renderItem={(item) => (
                    <Text
                        style={[
                            styles.optionText,
                            item.value === value && styles.optionTextSelected,
                        ]}
                    >
                        {item.label}
                    </Text>
                )}
                onSelect={(selected) => {
                    onValueChange?.(selected.value);
                    setIsOpen(false);
                    onDone?.();
                }}
                onClose={() => setIsOpen(false)}
            />
        </>
    );
};

export default Select;

const styles = StyleSheet.create({
    container: {
        gap: 8,
    },
    label: {
        ...Typography.label,
        color: Colors.placeholder,
    },
    select: {
        height: 52,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 12,
        width: '100%',
        paddingHorizontal: 16,
        backgroundColor: Colors.inputBackground,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    selectText: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.text,
        flex: 1,
    },
    placeholderText: {
        color: Colors.placeholder,
    },

    optionText: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        color: Colors.text,
    },
    optionTextSelected: {
        color: Colors.primary,
    },
});
