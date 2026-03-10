import { TextStyle } from 'react-native';
import { Fonts } from './fonts';

export const Typography = {
    /** Screen titles — "Welcome To BOB Finance", "Enter Verification Code" */
    h1: {
        fontSize: 28,
        fontFamily: Fonts.bold,
    } as TextStyle,

    /** Page titles — "Verify Your Information" */
    h2: {
        fontSize: 24,
        fontFamily: Fonts.bold,
    } as TextStyle,

    /** Section headings — "Front Of ID", "Verify Your ID Details" */
    h3: {
        fontSize: 18,
        fontFamily: Fonts.semiBold,
    } as TextStyle,

    /** Descriptive text — "Please enter your mobile number…" */
    subtitle: {
        fontSize: 15,
        fontFamily: Fonts.regular,
        lineHeight: 22,
    } as TextStyle,

    /** Default body text — input values, general text */
    body: {
        fontSize: 16,
        fontFamily: Fonts.regular,
    } as TextStyle,

    /** Emphasized body text — phone number highlights */
    bodyBold: {
        fontSize: 16,
        fontFamily: Fonts.semiBold,
    } as TextStyle,

    /** Field labels — "First Name", "ID Number" */
    label: {
        fontSize: 14,
        fontFamily: Fonts.medium,
    } as TextStyle,

    /** Small helper text — "You can resend the code in…" */
    caption: {
        fontSize: 14,
        fontFamily: Fonts.regular,
    } as TextStyle,

    /** Tappable links — "Get Help", "Resend Code" */
    link: {
        fontSize: 14,
        fontFamily: Fonts.semiBold,
    } as TextStyle,

    /** Button text */
    button: {
        fontSize: 16,
        fontFamily: Fonts.semiBold,
    } as TextStyle,

    /** OTP input digits */
    otp: {
        fontSize: 22,
        fontFamily: Fonts.semiBold,
    } as TextStyle,
} as const;
