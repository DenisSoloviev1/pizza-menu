export type DeliveryCard = {
  title: string;
  description: string;
  icon: string;
};

export const deliveryCardsConfig: DeliveryCard[] = [
  {
    title: 'Заказ по телефону',
    description:
      'После оформления заказа мы свяжемся с вами для уточнения деталей.',
    icon: 'order',
  },
  {
    title: 'Доставка курьером',
    description:
      'Мы доставим вашу пиццу горячей. Бесплатная доставка по городу.',
    icon: 'delivery',
  },
  {
    title: 'Оплата',
    description: 'Оплатить можно наличными или картой. И золотом тоже можно.',
    icon: 'pay',
  },
];
