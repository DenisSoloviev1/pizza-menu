import { deliveryCardsConfig } from '../model';

import { DeliveryCard } from './delivery-card';

export const DeliveryInfo = () => {
  return (
    <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
      {deliveryCardsConfig.map((card, idx) => (
        <DeliveryCard key={idx} {...card} />
      ))}
    </div>
  );
};
