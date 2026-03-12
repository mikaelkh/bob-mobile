import React from 'react';
import { Image, StyleSheet, View, type ViewStyle } from 'react-native';

interface DotsPatternProps {
    style?: ViewStyle;
}

export default function DotsPattern({ style }: DotsPatternProps) {
    return (
        <View pointerEvents="none" style={[styles.container, style]}>
            <Image
                source={require('../../../assets/images/bg-dots-pattern.png')}
                style={styles.image}
                resizeMode="cover"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        width: 514,
        height: 514,
        zIndex: 0,
    },
    image: {
        width: '100%',
        height: '100%',
    },
});
