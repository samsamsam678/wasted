import SalesDayScreen from '@/app/(store)/salesDay'
import SalesMonthScreen from '@/app/(store)/salesMonth'
import SalesWeekScreen from '@/app/(store)/salesWeek'
import { Colors, Palette } from '@/constants/theme'
import { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

type Period = 'day' | 'week' | 'month'
const PERIOD_LABELS: Record<Period, string> = { day: '일간', week: '주간', month: '월간' }

export default function StoreSalesScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    const insets = useSafeAreaInsets()
    const [period, setPeriod] = useState<Period>('week')

    return (
        <View style={[s.safe, { paddingTop: insets.top }]}>
            <View style={s.header}>
                <Text style={s.title}>매출</Text>
                <View style={s.segment}>
                    {(['day', 'week', 'month'] as Period[]).map((p) => {
                        const on = p === period
                        return (
                            <TouchableOpacity
                                key={p}
                                style={[s.segmentItem, on && s.segmentItemOn]}
                                activeOpacity={0.8}
                                onPress={() => setPeriod(p)}
                            >
                                <Text style={[s.segmentText, on ? s.segmentTextOn : s.segmentTextOff]}>
                                    {PERIOD_LABELS[p]}
                                </Text>
                            </TouchableOpacity>
                        )
                    })}
                </View>
            </View>

            {period === 'day' && <SalesDayScreen />}
            {period === 'week' && <SalesWeekScreen />}
            {period === 'month' && <SalesMonthScreen />}
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: C.bg,
    },
    header: {
        paddingHorizontal: 22,
        paddingTop: 8,
        gap: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: C.text,
        letterSpacing: -0.6,
    },
    segment: {
        flexDirection: 'row',
        backgroundColor: C.field,
        borderRadius: 14,
        padding: 4,
        gap: 3,
    },
    segmentItem: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 9,
        borderRadius: 11,
    },
    segmentItemOn: {
        backgroundColor: C.green,
        shadowColor: C.green,
        shadowOpacity: 0.22,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
    },
    segmentText: {
        fontSize: 13,
        fontWeight: '700',
    },
    segmentTextOn: {
        color: '#fff',
    },
    segmentTextOff: {
        color: C.placeholder,
    },
})
