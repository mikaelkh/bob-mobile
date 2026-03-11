export type RootStackParamList = {
    Login: undefined;
    OTPVerification: { phoneNumber?: string; countryCode?: string } | undefined;
    VerifyInformation: undefined;
};
