import { TextStyle } from 'react-native';
import { Fonts } from './fonts';

export const Typography = {
    /** Screen titles */
    h1: {
        fontSize: 24,
        fontFamily: Fonts.semiBold,
        lineHeight: 28
    } as TextStyle,

    /** Page titles */
    h2: {
        fontSize: 24,
        fontFamily: Fonts.bold,
    } as TextStyle,

    /** Section headings */
    h3: {
        fontSize: 18,
        fontFamily: Fonts.semiBold,
    } as TextStyle,

    /** Descriptive text */
    subtitle: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        lineHeight: 20,
    } as TextStyle,

    subtitleSemiBold: {
        fontSize: 16,
        fontFamily: Fonts.semiBold,
        lineHeight: 20,
    } as TextStyle,

    /** Default body text */
    body: {
        fontSize: 16,
        fontFamily: Fonts.regular,
        lineHeight: 28,

    } as TextStyle,

    /** Input placeholders & inline input values */
    inputText: {
        fontSize: 14,
        fontFamily: Fonts.medium,
    } as TextStyle,

    /** Field labels */
    label: {
        fontSize: 14,
        fontFamily: Fonts.medium,
    } as TextStyle,

    /** Small helper text */
    caption: {
        fontSize: 14,
        fontFamily: Fonts.regular,
    } as TextStyle,

    small: {
        fontSize: 12,
        fontFamily: Fonts.regular,
        lineHeight: 28,
    } as TextStyle,

    /** Tappable links  */
    link: {
        fontSize: 14,
        fontFamily: Fonts.semiBold,
    } as TextStyle,

    button: {
        fontSize: 16,
        fontFamily: Fonts.semiBold,
    } as TextStyle,
} as const;
