import type { SelectOption } from '../components/UI/Select';

/* ── Place of Birth ── */
export const PLACE_OF_BIRTH_OPTIONS: SelectOption[] = [
    { label: 'Beirut', value: 'beirut' },
    { label: 'Tripoli', value: 'tripoli' },
    { label: 'Sidon', value: 'sidon' },
    { label: 'Jounieh', value: 'jounieh' },
];

/* ── Gender ── */
export const GENDER_OPTIONS: SelectOption[] = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
];

/* ── Marital Status ── */
export const MARITAL_STATUS_OPTIONS: SelectOption[] = [
    { label: 'Single', value: 'single' },
    { label: 'Married', value: 'married' },
    { label: 'Divorced', value: 'divorced' },
    { label: 'Widowed', value: 'widowed' },
];

/* ── Blood Type ── */
export const BLOOD_TYPE_OPTIONS: SelectOption[] = [
    { label: 'A+', value: 'a+' },
    { label: 'A-', value: 'a-' },
    { label: 'B+', value: 'b+' },
    { label: 'B-', value: 'b-' },
    { label: 'AB+', value: 'ab+' },
    { label: 'AB-', value: 'ab-' },
    { label: 'O+', value: 'o+' },
    { label: 'O-', value: 'o-' },
];

/* ── Date parts ── */
export const DAY_OPTIONS: SelectOption[] = Array.from({ length: 31 }, (_, i) => ({
    label: String(i + 1),
    value: String(i + 1),
}));

export const MONTH_OPTIONS: SelectOption[] = Array.from({ length: 12 }, (_, i) => ({
    label: String(i + 1),
    value: String(i + 1),
}));

export const YEAR_OPTIONS: SelectOption[] = Array.from({ length: 100 }, (_, i) => {
    const y = new Date().getFullYear() - i;
    return { label: String(y), value: String(y) };
});
