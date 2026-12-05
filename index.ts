// Тип DeliveryMethod со значениями "pickup" | "courier".

type DeliveryMethod = "pickup" | "courier"
const options = { deliveryMethod: "pickup" } as const

// Интерфейс Order с полями заказа.

interface Order {
    title: string;
    price: number;
    quantity: number;
    deliveryMethod: DeliveryMethod;
    urgency: boolean
}

// Функция calculateOrder(order: Order). Она возвращает объект 
// с четырьмя числовыми полями: подытогом, стоимостью доставки, 
// доплатой за срочность и итогом. TypeScript может вывести 
// тип возвращаемого значения из кода, явная аннотация не обязательна.

function calculateOrder(order: Order) {
    const subtotal = order.price * order.quantity
    let delPrice = 0
    if (order.deliveryMethod === "courier") {
        delPrice = 300
    }
    else{
        delPrice = 0
    }

    let urgPrice = 0
    if (order.urgency) {
        urgPrice = 500
    }
    else{
        urgPrice = 0
    }
    const total = subtotal + delPrice + urgPrice
    console.log(`${order.title} | подытог: ${subtotal} | доставка: ${delPrice} | срочность: ${urgPrice} | итого: ${total}`)
}

function validateOrder(order: Order): string | null {
    if (order.quantity < 1) {
        return `Ошибка заказа «${order.title}»: количество должно быть целым числом больше 0`
    } 
    
    if (!Number.isFinite(order.price) || order.price < 0) {
        return`Ошибка заказа «${order.title}»: цена должна быть неотрицательным конечным числом`
    } 

    return null
}

// Функция printOrder(order: Order): void. Она печатает расчёт заказа.

function printOrder(order: Order): void {
    const status = validateOrder(order)
    if (status === null) {
        calculateOrder(order)
    }
    else {
        console.log(status)
    }
}

// Два корректных проверочных заказа: «Набор стикеров» и «Футболка» 
// из таблицы ниже, в указанном порядке.

printOrder(
    { title: "Набор стикеров", 
        price: 250, 
        quantity: 4, 
        deliveryMethod: "pickup", 
        urgency: false})

printOrder(
    { title: "Футболка", 
        price: 1200, 
        quantity: 2, 
        deliveryMethod: "courier", 
        urgency: true}) 

printOrder(
    { title: "Значок", 
        price: 150, 
        quantity: 0, 
        deliveryMethod: "pickup", 
        urgency: false})

printOrder(
    { title: "Плакат", 
        price: -100, 
        quantity: 1, 
        deliveryMethod: "courier", 
        urgency: false})