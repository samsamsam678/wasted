import ActiveOrderCard, { ActiveOrder } from '@/components/orderCard'
import DoneOrderCard, { DoneOrder } from '@/components/doneOrderCard'
import { Colors, Palette } from '@/constants/theme'
import { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'

const ACTIVE: ActiveOrder[] = [
    { id: 'a1', code: 'A-472', status: 'ready', statusLabel: '픽업 준비완료', deadline: '21:30까지 방문', store: '파리지엔 베이커리', menu: '모둠 빵 세트 · 1개', price: 5900 },
    { id: 'a2', code: 'B-108', status: 'preparing', statusLabel: '준비 중', deadline: '20:00 픽업 가능', store: '데일리 샐러드', menu: '그린 샐러드볼 · 2개', price: 11400 },
]

const DONE: DoneOrder[] = [
    { id: 'd1', store: '오월의 종', menu: '크루아상 세트 · 1개', date: '6월 28일', month: '2026년 6월', origin: 9000, price: 4500 },
    { id: 'd2', store: '모닝 커피로스터', menu: '원두 200g · 1개', date: '6월 25일', month: '2026년 6월', origin: 6000, price: 3300 },
    { id: 'd3', store: '파리지엔 베이커리', menu: '모둠 빵 세트 · 1개', date: '6월 20일', month: '2026년 6월', origin: 13000, price: 5900 },
    { id: 'd4', store: '데일리 샐러드', menu: '그린 샐러드볼 · 2개', date: '5월 30일', month: '2026년 5월', origin: 19000, price: 11400 },
    { id: 'd5', store: '스시 카운터', menu: '모둠 초밥 10p · 1개', date: '5월 18일', month: '2026년 5월', origin: 22000, price: 8800 },
]

const SAVED_TOTAL = 48700
const SAVED_COUNT = 12

const won = (n: number) => n.toLocaleString('ko-KR')

export default function OrdersScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    const [tab, setTab] = useState<'active' | 'done'>('active')

    const grouped = DONE.reduce<Record<string, DoneOrder[]>>((acc, o) => {
        (acc[o.month] ||= []).push(o)
        return acc
    }, {})

    return (
        <View style={s.safe}>
            <View style={s.header}>
                <Text style={s.title}>주문내역</Text>
                <View style={s.tabs}>
                    <TouchableOpacity
                        onPress={() => setTab('active')}
                        activeOpacity={0.7}
                        style={[s.tab, tab === 'active' && s.tabActive]}
                    >
                        <Text style={[s.tabText, tab === 'active' ? s.tabTextOn : s.tabTextOff]}>
                            진행 중<Text style={{ color: C.green }}> {ACTIVE.length}</Text>
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setTab('done')}
                        activeOpacity={0.7}
                        style={[s.tab, tab === 'done' && s.tabActive]}
                    >
                        <Text style={[s.tabText, tab === 'done' ? s.tabTextOn : s.tabTextOff]}>완료</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {tab === 'active' ? (
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.list}>
                    {ACTIVE.map((o) => (
                        <ActiveOrderCard key={o.id} order={o} C={C} />
                    ))}
                </ScrollView>
            ) : (
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.list}>
                    <View style={s.summary}>
                        <View>
                            <Text style={s.summaryLabel}>지금까지 아낀 금액</Text>
                            <Text style={s.summaryValue}>{won(SAVED_TOTAL)}원</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={s.summaryLabel}>구한 음식</Text>
                            <Text style={s.summaryValue}>{SAVED_COUNT}개</Text>
                        </View>
                    </View>

                    {Object.entries(grouped).map(([month, orders]) => (
                        <View key={month} style={{ gap: 14 }}>
                            <Text style={s.monthLabel}>{month}</Text>
                            {orders.map((o) => (
                                <DoneOrderCard key={o.id} order={o} C={C} />
                            ))}
                        </View>
                    ))}
                </ScrollView>
            )}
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
    tabs: {
        flexDirection: 'row',
        gap: 24,
        borderBottomWidth: 1.5,
        borderBottomColor: C.border,
    },
    tab: {
        paddingBottom: 12,
        marginBottom: -1.5,
    },
    tabActive: {
        borderBottomWidth: 2.5,
        borderBottomColor: C.green,
    },
    tabText: {
        fontSize: 15,
    },
    tabTextOn: {
        fontWeight: '700',
        color: C.text,
    },
    tabTextOff: {
        fontWeight: '600',
        color: '#a3ad96',
    },
    list: {
        paddingHorizontal: 22,
        paddingVertical: 18,
        gap: 16,
    },
    summary: {
        backgroundColor: '#EAF3E1',
        borderRadius: 18,
        paddingHorizontal: 18,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    summaryLabel: {
        fontSize: 12,
        color: '#5f7a4a',
        fontWeight: '600',
    },
    summaryValue: {
        fontSize: 22,
        fontWeight: '800',
        color: '#3c7a22',
        letterSpacing: -0.4,
        marginTop: 3,
    },
    monthLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#a3ad96',
        paddingLeft: 2,
    },
})
