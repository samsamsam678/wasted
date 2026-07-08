import { Colors, Palette } from '@/constants/theme'
import { useState } from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native'

type Props = {
    label?: string
    value: string
    onChangeText: (v: string) => void
    placeholder?: string
}

export default function PasswordInput({ label, value, onChangeText, placeholder = '비밀번호' }: Props) {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const [show, setShow] = useState(false)

    return (
        <View style={s.fieldGroup}>
            {label ? <Text style={s.label}>{label}</Text> : null}
            <View style={s.pwRow}>
                <TextInput
                    style={s.pwInput}
                    placeholder={placeholder}
                    placeholderTextColor={C.placeholder}
                    secureTextEntry={!show}
                    value={value}
                    onChangeText={onChangeText}
                />
                <TouchableOpacity onPress={() => setShow((v) => !v)}>
                    <Text style={s.pwToggle}>{show ? '숨기기' : '보기'}</Text>
                </TouchableOpacity>
            </View>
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
    pwRow: {
        backgroundColor: C.field,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 16,
        paddingHorizontal: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    pwInput: {
        flex: 1,
        paddingVertical: 15,
        fontSize: 15,
        color: C.text,
    },
    pwToggle: {
        fontSize: 13,
        color: C.placeholder,
        fontWeight: '500',
    },
})
