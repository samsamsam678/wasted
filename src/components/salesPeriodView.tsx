import ChartBar from '@/components/chartBar'
import { Colors, Palette } from '@/constants/theme'
import { useEffect, useRef } from 'react'
import { Animated, Easing, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native'

const HEADER_BG = '#243018'

const won = (n: number) => n.toLocaleString('ko-KR')

export type ChartPoint = { label: string; value: number }
export type TopProduct = { rank: number; name: string; sold: number; revenue: number }

export type SalesPeriodData = {
    periodLabel: string
    total: number
    growth: number
    growthCaption: string
    stats: { count: string; avg: string; pickup: string }
    chartTitle: string
    chartUnit: string
    chart: ChartPoint[]
    topProducts: TopProduct[]
    nextSettleDate: string
    settleAmount: number
}

type Props = { data: SalesPeriodData }

export default function SalesPeriodView({ data }: Props) {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    const heroAnim = useRef(new Animated.Value(0)).current
    useEffect(() => {
        heroAnim.setValue(0)
        Animated.timing(heroAnim, {
            toValue: 1,
            duration: 500,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
        }).start()
    }, [data])

    const maxChart = Math.max(...data.chart.map((d) => d.value))

    return (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 18, gap: 22 }}>
            <Animated.View
                style={[
                    s.hero,
                    {
                        opacity: heroAnim,
                        transform: [{ translateY: heroAnim.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }],
                    },
                ]}
            >
                <View style={s.heroLeaf} />
                <Text style={s.heroLabel}>{data.periodLabel} 매출</Text>
                <View style={s.heroValueRow}>
                    <Text style={s.heroValue}>{won(data.total)}</Text>
                    <Text style={s.heroUnit}>원</Text>
                </View>
                <View style={s.growthRow}>
                    <View style={s.growthTag}>
                        <Text style={s.growthText}>▲ {data.growth}%</Text>
                    </View>
                    <Text style={s.growthCaption}>{data.growthCaption}</Text>
                </View>
            </Animated.View>

            <View style={s.statRow}>
                {[
                    { value: data.stats.count, label: '판매 건수' },
                    { value: data.stats.avg, label: '평균 단가(원)' },
                    { value: data.stats.pickup, label: '픽업률' },
                ].map((item) => (
                    <View key={item.label} style={s.statCard}>
                        <Text style={s.statValue}>{item.value}</Text>
                        <Text style={s.statLabel}>{item.label}</Text>
                    </View>
                ))}
            </View>

            <View style={s.chartCard}>
                <View style={s.chartHead}>
                    <Text style={s.chartTitle}>{data.chartTitle}</Text>
                    <Text style={s.chartUnit}>{data.chartUnit}</Text>
                </View>
                <View style={s.chartBody}>
                    {data.chart.map((d, i, arr) => (
                        <ChartBar
                            key={d.label}
                            C={C}
                            label={d.label}
                            value={d.value}
                            ratio={d.value / maxChart}
                            highlight={i === arr.length - 1}
                            strong={d.value >= maxChart * 0.85}
                            delay={i * 80}
                        />
                    ))}
                </View>
            </View>

            <View style={{ gap: 13 }}>
                <Text style={s.sectionTitle}>인기 판매 상품</Text>
                <View style={{ gap: 11, paddingHorizontal: 22 }}>
                    {data.topProducts.map((p) => (
                        <View key={p.rank} style={s.productRow}>
                            <Text style={[s.rank, p.rank === 1 && s.rankFirst]}>{p.rank}</Text>
                            <View style={s.productThumb} />
                            <View style={{ flex: 1, gap: 2 }}>
                                <Text style={s.productName}>{p.name}</Text>
                                <Text style={s.productSold}>{p.sold}건 판매</Text>
                            </View>
                            <Text style={s.productRevenue}>{won(p.revenue)}원</Text>
                        </View>
                    ))}
                </View>
            </View>

            <View style={s.settlement}>
                <View>
                    <Text style={s.settleLabel}>다음 정산일</Text>
                    <Text style={s.settleValue}>{data.nextSettleDate}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                    <Text style={s.settleLabel}>정산 예정 금액</Text>
                    <Text style={[s.settleValue, { color: C.green }]}>{won(data.settleAmount)}원</Text>
                </View>
            </View>
        </ScrollView>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    hero: {
        marginHorizontal: 22,
        backgroundColor: HEADER_BG,
        borderRadius: 26,
        padding: 22,
        overflow: 'hidden',
    },
    heroLeaf: {
        position: 'absolute',
        right: -24,
        top: -24,
        width: 130,
        height: 130,
        borderTopLeftRadius: 91,
        borderBottomRightRadius: 91,
        backgroundColor: 'rgba(255,255,255,0.06)',
    },
    heroLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.65)',
    },
    heroValueRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 6,
        marginTop: 10,
    },
    heroValue: {
        fontSize: 34,
        fontWeight: '800',
        color: '#fff',
        letterSpacing: -0.6,
    },
    heroUnit: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
    },
    growthRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 10,
    },
    growthTag: {
        backgroundColor: 'rgba(143,203,106,0.2)',
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: 8,
    },
    growthText: {
        color: '#8FCB6A',
        fontSize: 12,
        fontWeight: '800',
    },
    growthCaption: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.6)',
        fontWeight: '500',
    },
    statRow: {
        flexDirection: 'row',
        gap: 11,
        paddingHorizontal: 22,
    },
    statCard: {
        flex: 1,
        backgroundColor: C.field,
        borderRadius: 18,
        paddingVertical: 15,
        alignItems: 'center',
        gap: 5,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '800',
        color: C.text,
    },
    statLabel: {
        fontSize: 11,
        color: C.muted,
        fontWeight: '600',
    },
    chartCard: {
        marginHorizontal: 22,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 22,
        padding: 20,
    },
    chartHead: {
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'space-between',
    },
    chartTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: C.text,
    },
    chartUnit: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '600',
    },
    chartBody: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 8,
        height: 164,
        marginTop: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: C.text,
        letterSpacing: -0.4,
        paddingHorizontal: 22,
    },
    productRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    rank: {
        width: 24,
        textAlign: 'center',
        fontSize: 14,
        fontWeight: '800',
        color: C.placeholder,
    },
    rankFirst: {
        color: C.green,
    },
    productThumb: {
        width: 44,
        height: 44,
        borderRadius: 11,
        backgroundColor: C.field,
    },
    productName: {
        fontSize: 14,
        fontWeight: '700',
        color: C.text,
    },
    productSold: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
    },
    productRevenue: {
        fontSize: 14,
        fontWeight: '800',
        color: C.text,
    },
    settlement: {
        marginHorizontal: 22,
        backgroundColor: C.field,
        borderRadius: 18,
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    settleLabel: {
        fontSize: 12,
        color: C.muted,
        fontWeight: '600',
    },
    settleValue: {
        fontSize: 15,
        fontWeight: '800',
        color: C.text,
        marginTop: 3,
    },
})
