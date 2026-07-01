import { Palette } from '@/constants/theme'
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native'

type Props = {
    categories: string[]
    active: string
    onSelect: (category: string) => void
    C: Palette
}

export default function CategoryFilter({ categories, active, onSelect, C }: Props) {
    const s = styles(C)
    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.catRow}>
            {categories.map((c) => {
                const on = c === active
                return (
                    <TouchableOpacity
                        key={c}
                        activeOpacity={0.8}
                        onPress={() => onSelect(c)}
                        style={[s.chip, on ? s.chipOn : s.chipOff]}
                    >
                        <Text style={[s.chipText, on ? s.chipTextOn : s.chipTextOff]}>{c}</Text>
                    </TouchableOpacity>
                )
            })}
        </ScrollView>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    catRow: {
        gap: 9,
        paddingHorizontal: 22,
        paddingVertical: 2,
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 9,
        borderRadius: 12,
    },
    chipOn: {
        backgroundColor: C.green,
    },
    chipOff: {
        backgroundColor: C.field,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '600',
    },
    chipTextOn: {
        color: '#fff',
        fontWeight: '700',
    },
    chipTextOff: {
        color: C.label,
    },
})
