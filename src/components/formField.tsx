import { Colors, Palette } from '@/constants/theme'
import { KeyboardTypeOptions, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native'

type Props = {
    label: string
    value: string
    onChangeText: (v: string) => void
    placeholder?: string
    keyboardType?: KeyboardTypeOptions
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters'
}

export default function FormField({ label, value, onChangeText, placeholder, keyboardType, autoCapitalize }: Props) {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    return (
        <View style={s.fieldGroup}>
            <Text style={s.label}>{label}</Text>
            <TextInput
                style={s.input}
                placeholder={placeholder}
                placeholderTextColor={C.placeholder}
                keyboardType={keyboardType}
                autoCapitalize={autoCapitalize}
                value={value}
                onChangeText={onChangeText}
            />
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    fieldGroup: {
        gap: 7,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: C.label,
        paddingLeft: 4,
    },
    input: {
        backgroundColor: C.field,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 16,
        paddingVertical: 15,
        paddingHorizontal: 18,
        fontSize: 15,
        color: C.text,
    },
})
