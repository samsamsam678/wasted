import { Colors, Palette } from '@/constants/theme'
import { Ionicons } from '@expo/vector-icons'
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'

type MenuRowProps = {
    icon: React.ComponentProps<typeof Ionicons>['name']
    label: string
    sub?: string
    onPress?: () => void
    divider?: boolean
}

export default function MenuRow({ icon, label, sub, onPress, divider = false }: MenuRowProps) {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    return (
        <TouchableOpacity
            style={[s.item, divider && s.divider]}
            activeOpacity={0.6}
            onPress={onPress}
        >
            <Ionicons name={icon} size={20} color={C.label} />
            <View style={{ flex: 1, gap: 2 }}>
                <Text style={s.label}>{label}</Text>
                {sub ? <Text style={s.sub}>{sub}</Text> : null}
            </View>
            <Ionicons name="chevron-forward" size={16} color={C.border} />
        </TouchableOpacity>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 13,
        paddingHorizontal: 16,
        paddingVertical: 15,
    },
    divider: {
        borderBottomWidth: 1,
        borderBottomColor: C.border,
    },
    label: {
        fontSize: 14,
        fontWeight: '700',
        color: C.text,
    },
    sub: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
    },
})
