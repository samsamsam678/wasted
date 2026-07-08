import { Colors, Palette } from '@/constants/theme'
import { StyleSheet, Text, useColorScheme, View } from 'react-native'

type Props = {
    step: string
    stepLabel: string
    title: string
}

export default function StepHeading({ step, stepLabel, title }: Props) {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    return (
        <View style={s.heading}>
            <View style={s.stepRow}>
                <View style={s.stepBadge}>
                    <Text style={s.stepBadgeText}>{step}</Text>
                </View>
                <Text style={s.stepLabel}>{stepLabel}</Text>
            </View>
            <Text style={s.title}>{title}</Text>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    heading: {
        marginTop: 24,
        gap: 8,
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    stepBadge: {
        backgroundColor: C.field,
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: 8,
    },
    stepBadgeText: {
        fontSize: 12,
        fontWeight: '700',
        color: C.green,
    },
    stepLabel: {
        fontSize: 13,
        color: C.placeholder,
        fontWeight: '600',
    },
    title: {
        fontSize: 25,
        fontWeight: '800',
        letterSpacing: -0.6,
        color: C.text,
        lineHeight: 32,
    },
})
