import SalesPeriodView, { SalesPeriodData } from '@/components/salesPeriodView'

const won = (n: number) => n.toLocaleString('ko-KR')

const DATA: SalesPeriodData = {
    periodLabel: '일간',
    total: 41300,
    growth: 8,
    growthCaption: '어제 대비',
    stats: { count: '7건', avg: won(5900), pickup: '100%' },
    chartTitle: '시간대별 매출',
    chartUnit: '단위: 천원',
    chart: [
        { label: '07–10', value: 3 },
        { label: '10–13', value: 6 },
        { label: '13–16', value: 5 },
        { label: '16–19', value: 8 },
        { label: '19–21', value: 14 },
    ],
    topProducts: [
        { rank: 1, name: '모둠 빵 세트', sold: 3, revenue: 17700 },
        { rank: 2, name: '크루아상 세트', sold: 2, revenue: 9000 },
        { rank: 3, name: '치아바타 3종', sold: 1, revenue: 3300 },
    ],
    nextSettleDate: '7월 15일 (화)',
    settleAmount: 256140,
}

export default function SalesDayScreen() {
    return <SalesPeriodView data={DATA} />
}
