export const statCards = [
  {
    id: 'orders',
    title: 'Total Orders',
    value: '384,425',
    compare: 'Compared to (₹84,364 last day)',
    change: 12,
    trend: 'up' as const,
  },
  {
    id: 'subscribers',
    title: 'Total Subscribers',
    value: '824',
    compare: 'Compared to (733 last day)',
    change: 17,
    trend: 'up' as const,
  },
  {
    id: 'refunded',
    title: 'Refunded',
    value: '₹4,834.00',
    compare: 'Compared to (₹733 last day)',
    change: 13,
    trend: 'up' as const,
  },
  {
    id: 'sales',
    title: 'Total Sales',
    value: '₹73,635.00',
    compare: 'Compared to (₹9,947 last day)',
    change: 12,
    trend: 'down' as const,
  },
]

export const orderSummaryStats = [
  { label: 'On Delivery', value: '7,438' },
  { label: 'Canceled', value: '734' },
  { label: 'Total Delivered', value: '4,943' },
  { label: 'In Process', value: '349' },
]

export const purchaseCards = [
  {
    title: 'Orders',
    value: '₹834,257',
    change: 'Increased By 12%',
    progress: 72,
  },
  {
    title: 'New Customers',
    value: '834',
    change: 'Increased By 10%',
    progress: 58,
  },
]

export const popularItems = [
  { name: 'Regular Thali', count: '1,346', percent: '35%', color: '#0C5814' },
  { name: 'Punjabi Thali', count: '9,842', percent: '15%', color: '#1D942A' },
  { name: 'Desserts', count: '6,274', percent: '25%', color: '#52CA4C' },
  { name: 'Sunday Special', count: '7,893', percent: '25%', color: '#4BF343' },
]

export const orderManagementRows = [
  {
    id: '7384',
    name: 'Regular Thali',
    price: '₹99.00',
    image: '/images/thali-regular.png',
    received: '7384',
    delivered: '6482',
    cancelled: '837',
    pending: '648',
    queries: '8465',
  },
  {
    id: '4958',
    name: 'Sunday Special Thali',
    price: '₹199.00',
    image: '/images/thali-special.png',
    received: '4958',
    delivered: '823',
    cancelled: '738',
    pending: '9743',
    queries: '734',
  },
]

export const customerGrowthMonths = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct',
]

export const customerGrowthData = [
  { month: 'Jan', new: 12000, regular: 8000 },
  { month: 'Feb', new: 14000, regular: 9500 },
  { month: 'Mar', new: 11000, regular: 10200 },
  { month: 'Apr', new: 16000, regular: 11000 },
  { month: 'May', new: 15000, regular: 12500 },
  { month: 'Jun', new: 24892, regular: 18000 },
  { month: 'Jul', new: 19000, regular: 16000 },
  { month: 'Aug', new: 17500, regular: 15500 },
  { month: 'Sep', new: 20000, regular: 17000 },
  { month: 'Oct', new: 22000, regular: 18500 },
]

export const orderChartData = Array.from({ length: 17 }, (_, i) => ({
  day: String(10 + i),
  burger: 40 + Math.sin(i * 0.5) * 25 + i * 2,
  pizza: 30 + Math.cos(i * 0.4) * 20 + i * 1.5,
}))
