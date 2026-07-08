import SalesPeriodView, { SalesPeriodData } from '@/components/salesPeriodView'

const won = (n: number) => n.toLocaleString('ko-KR')

const DATA: SalesPeriodData = {
    periodLabel: '주간',
    total: 284600,
    growth: 12,
    growthCaption: '전주 대비',
    stats: { count: '42건', avg: won(6776), pickup: '98%' },
    chartTitle: '요일별 매출',
    chartUnit: '단위: 천원',
    chart: [
        { label: '월', value: 28 },
        { label: '화', value: 33 },
        { label: '수', value: 31 },
        { label: '목', value: 40 },
        { label: '금', value: 52 },
        { label: '토', value: 58 },
        { label: '오늘', value: 42 },
    ],
    topProducts: [
        { rank: 1, name: '모둠 빵 세트', sold: 18, revenue: 106200 },
        { rank: 2, name: '크루아상 세트', sold: 15, revenue: 67500 },
        { rank: 3, name: '치아바타 3종', sold: 9, revenue: 29700 },
    ],
    nextSettleDate: '7월 15일 (화)',
    settleAmount: 256140,
}

export default function SalesWeekScreen() {
    return <SalesPeriodView data={DATA} />
}
