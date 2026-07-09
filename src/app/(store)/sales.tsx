import SalesPeriodView, { ChartPoint, SalesPeriodData, TopProduct } from '@/components/salesPeriodView'
import { Colors, Palette } from '@/constants/theme'
import { getToken } from '@/lib/auth'
import { useEffect, useState } from 'react'
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const API_URL = process.env.EXPO_PUBLIC_API_URL

type Period = 'day' | 'week' | 'month'
const PERIOD_LABELS: Record<Period, string> = { day: '일간', week: '주간', month: '월간' }
const GROWTH_CAPTION: Record<Period, string> = { day: '어제 대비', week: '전주 대비', month: '지난달 대비' }
const won = (n: number) => n.toLocaleString('ko-KR')

function isSameDay(a: Date, b: Date) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function computeData(orders: any[], period: Period): SalesPeriodData {
    const now = new Date()
    const startOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

    const inPeriod = (dateStr: string) => {
        const d = new Date(dateStr)
        if (period === 'day') return isSameDay(d, now)
        if (period === 'week') {
            const day = now.getDay()
            const weekStart = startOf(now)
            weekStart.setDate(weekStart.getDate() - (day === 0 ? 6 : day - 1))
            return d >= weekStart
        }
        return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
    }

    const inPrev = (dateStr: string) => {
        const d = new Date(dateStr)
        if (period === 'day') {
            const yesterday = new Date(now)
            yesterday.setDate(yesterday.getDate() - 1)
            return isSameDay(d, yesterday)
        }
        if (period === 'week') {
            const day = now.getDay()
            const thisWeekStart = startOf(now)
            thisWeekStart.setDate(thisWeekStart.getDate() - (day === 0 ? 6 : day - 1))
            const prevWeekStart = new Date(thisWeekStart)
            prevWeekStart.setDate(prevWeekStart.getDate() - 7)
            return d >= prevWeekStart && d < thisWeekStart
        }
        const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1)
        return d.getFullYear() === prevMonth.getFullYear() && d.getMonth() === prevMonth.getMonth()
    }

    const done = (o: any) => o.status === 'CONFIRMED' || o.status === 'COMPLETED'
    const revenue = (o: any) => (o.product?.discountPrice ?? 0) * o.quantity

    const periodOrders = orders.filter((o) => inPeriod(o.createdAt))
    const prevOrders = orders.filter((o) => inPrev(o.createdAt))
    const periodDone = periodOrders.filter(done)
    const prevDone = prevOrders.filter(done)

    const total = periodDone.reduce((s, o) => s + revenue(o), 0)
    const prevTotal = prevDone.reduce((s, o) => s + revenue(o), 0)
    const growth = prevTotal > 0 ? Math.round(((total - prevTotal) / prevTotal) * 100) : 0
    const avgPrice = periodDone.length > 0 ? Math.round(total / periodDone.length) : 0
    const pickupRate = periodOrders.length > 0
        ? Math.round((periodDone.length / periodOrders.length) * 100)
        : 0

    // Chart
    let chart: ChartPoint[] = []
    if (period === 'day') {
        const slots = [
            { label: '07–10', start: 7, end: 10 },
            { label: '10–13', start: 10, end: 13 },
            { label: '13–16', start: 13, end: 16 },
            { label: '16–19', start: 16, end: 19 },
            { label: '19–', start: 19, end: 24 },
        ]
        chart = slots.map(({ label, start, end }) => ({
            label,
            value: periodDone.filter((o) => {
                const h = new Date(o.createdAt).getHours()
                return h >= start && h < end
            }).reduce((s, o) => s + Math.round(revenue(o) / 1000), 0),
        }))
    } else if (period === 'week') {
        const DAY_LABELS = ['일', '월', '화', '수', '목', '금', '토']
        chart = Array.from({ length: 7 }, (_, i) => {
            const d = new Date(now)
            const day = now.getDay()
            const mondayOffset = day === 0 ? -6 : 1 - day
            d.setDate(now.getDate() + mondayOffset + i)
            const isToday = isSameDay(d, now)
            const label = isToday ? '오늘' : DAY_LABELS[d.getDay()]
            const value = orders.filter((o) => done(o) && isSameDay(new Date(o.createdAt), d))
                .reduce((s, o) => s + Math.round(revenue(o) / 1000), 0)
            return { label, value }
        })
    } else {
        chart = [1, 2, 3, 4].map((week) => {
            const start = new Date(now.getFullYear(), now.getMonth(), (week - 1) * 7 + 1)
            const end = new Date(now.getFullYear(), now.getMonth(), week * 7 + 1)
            const value = periodDone.filter((o) => {
                const d = new Date(o.createdAt)
                return d >= start && d < end
            }).reduce((s, o) => s + Math.round(revenue(o) / 10000), 0)
            return { label: `${week}주`, value }
        })
    }

    // Top products
    const productMap: Record<string, { name: string; sold: number; revenue: number }> = {}
    periodDone.forEach((o) => {
        const name = o.product?.name ?? '상품'
        if (!productMap[name]) productMap[name] = { name, sold: 0, revenue: 0 }
        productMap[name].sold += o.quantity
        productMap[name].revenue += revenue(o)
    })
    const topProducts: TopProduct[] = Object.values(productMap)
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 3)
        .map((p, i) => ({ rank: i + 1, ...p }))

    // Next settlement (15th of next month)
    const nextSettle = new Date(now.getFullYear(), now.getMonth() + (now.getDate() > 15 ? 1 : 0), 15)
    const monthLabel = `${nextSettle.getMonth() + 1}월 ${nextSettle.getDate()}일`
    const settleAmount = Math.round(total * 0.97)

    return {
        periodLabel: PERIOD_LABELS[period],
        total,
        growth,
        growthCaption: GROWTH_CAPTION[period],
        stats: {
            count: `${periodDone.length}건`,
            avg: won(avgPrice),
            pickup: `${pickupRate}%`,
        },
        chartTitle: period === 'day' ? '시간대별 매출' : period === 'week' ? '요일별 매출' : '주차별 매출',
        chartUnit: period === 'month' ? '단위: 만원' : '단위: 천원',
        chart,
        topProducts,
        nextSettleDate: monthLabel,
        settleAmount,
    }
}

export default function StoreSalesScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const insets = useSafeAreaInsets()

    const [period, setPeriod] = useState<Period>('week')
    const [orders, setOrders] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getToken().then((token) => {
            fetch(`${API_URL}/orders/store`, {
                headers: { Authorization: `Bearer ${token}` },
            })
                .then((r) => r.json())
                .then((data) => setOrders(Array.isArray(data) ? data : []))
                .catch(() => {})
                .finally(() => setLoading(false))
        })
    }, [])

    const data = computeData(orders, period)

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

            {loading ? (
                <ActivityIndicator style={{ marginTop: 40 }} color={C.green} />
            ) : (
                <SalesPeriodView data={data} />
            )}
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.bg },
    header: { paddingHorizontal: 22, paddingTop: 8, gap: 16 },
    title: { fontSize: 24, fontWeight: '800', color: C.text, letterSpacing: -0.6 },
    segment: {
        flexDirection: 'row',
        backgroundColor: C.field,
        borderRadius: 14,
        padding: 4,
        gap: 3,
    },
    segmentItem: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 11 },
    segmentItemOn: {
        backgroundColor: C.green,
        shadowColor: C.green,
        shadowOpacity: 0.22,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
    },
    segmentText: { fontSize: 13, fontWeight: '700' },
    segmentTextOn: { color: '#fff' },
    segmentTextOff: { color: C.placeholder },
})
