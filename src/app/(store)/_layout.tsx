import { Colors } from '@/constants/theme'
import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import { useColorScheme } from 'react-native'

type IoniconsName = React.ComponentProps<typeof Ionicons>['name']

const TAB_ICONS: Record<string, { outline: IoniconsName; filled: IoniconsName }> = {
    index:    { outline: 'home-outline',        filled: 'home' },
    orders:   { outline: 'receipt-outline',     filled: 'receipt' },
    products: { outline: 'basket-outline',      filled: 'basket' },
    sales:    { outline: 'bar-chart-outline',   filled: 'bar-chart' },
    store:    { outline: 'person-outline',      filled: 'person' },
}

export default function StoreLayout() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: C.green,
                tabBarInactiveTintColor: C.placeholder,
                tabBarStyle: {
                    backgroundColor: C.bg,
                    borderTopColor: C.border,
                    borderTopWidth: 1,
                    height: 78,
                    paddingTop: 10,
                    paddingBottom: 26,
                },
                tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: '홈',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons name={focused ? TAB_ICONS.index.filled : TAB_ICONS.index.outline} size={22} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="orders"
                options={{
                    title: '예약',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons name={focused ? TAB_ICONS.orders.filled : TAB_ICONS.orders.outline} size={22} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="products"
                options={{
                    title: '상품',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons name={focused ? TAB_ICONS.products.filled : TAB_ICONS.products.outline} size={22} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="sales"
                options={{
                    title: '매출',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons name={focused ? TAB_ICONS.sales.filled : TAB_ICONS.sales.outline} size={22} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="store"
                options={{
                    title: '내 가게',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons name={focused ? TAB_ICONS.store.filled : TAB_ICONS.store.outline} size={22} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="addProduct"
                options={{ href: null }}
            />
        </Tabs>
    )
}
