import DoneOrderCard, { DoneOrder } from '@/components/doneOrderCard'
import EmptyState from '@/components/emptyState'
import ActiveOrderCard, { ActiveOrder } from '@/components/orderCard'
import { Colors, Palette } from '@/constants/theme'
import { getToken } from '@/lib/auth'
import { useEffect, useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const API_URL = process.env.EXPO_PUBLIC_API_URL

function mapOrder(o: any): { active: ActiveOrder | null; done: DoneOrder | null } {
    const date = new Date(o.createdAt)
    const month = `${date.getFullYear()}년 ${date.getMonth() + 1}월`
    const dateStr = `${date.getMonth() + 1}월 ${date.getDate()}일`
    const menu = `${o.product?.name ?? '상품'} · ${o.quantity}개`
    const store = o.product?.store?.name ?? '가게'
    const price = (o.product?.discountPrice ?? 0) * o.quantity
    const origin = (o.product?.originalPrice ?? 0) * o.quantity

    if (o.status === 'COMPLETED' || o.status === 'CANCELLED') {
        return {
            active: null,
            done: { id: o.id, store, menu, date: dateStr, month, origin, price, createdAt: o.createdAt, hasReview: !!o.review }
        }
    }
    return {
        active: {
            id: o.id,
            code: o.id.slice(-5).toUpperCase(),
            status: o.status === 'CONFIRMED' ? 'ready' : 'preparing',
            statusLabel: o.status === 'CONFIRMED' ? '픽업 준비완료' : '준비 중',
            deadline: '픽업 가능',
            store,
            menu,
            price,
        },
        done: null,
    }
}

const won = (n: number) => n.toLocaleString('ko-KR')

export default function OrdersScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const insets = useSafeAreaInsets()

    const [tab, setTab] = useState<'active' | 'done'>('active')
    const [active, setActive] = useState<ActiveOrder[]>([])
    const [done, setDone] = useState<DoneOrder[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getToken().then((token) => {
            fetch(`${API_URL}/orders/my`, {
                headers: { Authorization: `Bearer ${token}` }
            })
                .then((r) => r.json())
                .then((data) => {
                    const mapped = data.map(mapOrder)
                    setActive(mapped.map((m: any) => m.active).filter(Boolean))
                    setDone(mapped.map((m: any) => m.done).filter(Boolean))
                })
                .catch(() => { })
                .finally(() => setLoading(false))
        })
    }, [])

    const grouped = done.reduce<Record<string, DoneOrder[]>>((acc, o) => {
        (acc[o.month] ||= []).push(o)
        return acc
    }, {})

    const savedTotal = done.reduce((sum, o) => sum + (o.origin - o.price), 0)
    const savedCount = done.length

    return (
        <View style={[s.safe, { paddingTop: insets.top }]}>
            <View style={s.header}>
                <Text style={s.title}>주문내역</Text>
                <View style={s.tabs}>
                    <TouchableOpacity
                        onPress={() => setTab('active')}
                        activeOpacity={0.7}
                        style={[s.tab, tab === 'active' && s.tabActive]}
                    >
                        <Text style={[s.tabText, tab === 'active' ? s.tabTextOn : s.tabTextOff]}>
                            진행 중<Text style={{ color: C.green }}> {active.length}</Text>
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
                    {active.length === 0 && !loading && (
                        <EmptyState message="진행 중인 주문이 없어요" />
                    )}
                    {active.map((o) => (
                        <ActiveOrderCard key={o.id} order={o} C={C} />
                    ))}
                </ScrollView>
            ) : (
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.list}>
                    <View style={s.summary}>
                        <View>
                            <Text style={s.summaryLabel}>지금까지 아낀 금액</Text>
                            <Text style={s.summaryValue}>{won(savedTotal)}원</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={s.summaryLabel}>구한 음식</Text>
                            <Text style={s.summaryValue}>{savedCount}개</Text>
                        </View>
                    </View>

                    {Object.entries(grouped).map(([month, orders]) => (
                        <View key={month} style={{ gap: 14 }}>
                            <Text style={s.monthLabel}>{month}</Text>
                            {orders.map((o) => (
                                <DoneOrderCard
                                    key={o.id}
                                    order={o}
                                    C={C}
                                    onReviewed={(id) => setDone((list) => list.map((d) => d.id === id ? { ...d, hasReview: true } : d))}
                                />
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
