import { eventCards } from './model';
import { EventCard } from './ui/event-card';

export const EventsCarousel = () => {
  return (
    <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
      {eventCards.map((item, idx) => (
        <EventCard key={idx} {...item} />
      ))}
    </div>
  );
};
