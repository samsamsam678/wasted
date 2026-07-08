import SalesPeriodView, { SalesPeriodData } from '@/components/salesPeriodView'

const won = (n: number) => n.toLocaleString('ko-KR')

const DATA: SalesPeriodData = {
    periodLabel: '월간',
    total: 1180200,
    growth: 5,
    growthCaption: '지난달 대비',
    stats: { count: '176건', avg: won(6706), pickup: '97%' },
    chartTitle: '주차별 매출',
    chartUnit: '단위: 만원',
    chart: [
        { label: '1주', value: 24.8 },
        { label: '2주', value: 26.1 },
        { label: '3주', value: 21.3 },
        { label: '4주', value: 28.4 },
    ],
    topProducts: [
        { rank: 1, name: '모둠 빵 세트', sold: 72, revenue: 424800 },
        { rank: 2, name: '크루아상 세트', sold: 60, revenue: 270000 },
        { rank: 3, name: '치아바타 3종', sold: 36, revenue: 118800 },
    ],
    nextSettleDate: '7월 15일 (화)',
    settleAmount: 256140,
}

export default function SalesMonthScreen() {
    return <SalesPeriodView data={DATA} />
}
