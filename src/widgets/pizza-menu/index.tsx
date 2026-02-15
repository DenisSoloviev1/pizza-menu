import { FilterTabs } from '@/features/filter-tabs';

export const PizzaMenu = () => {
  return (
    <>
      <FilterTabs />

      <div
        className='grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
        id='menu'
      >
        {Array.from({ length: 12 }).map((item, idx) => (
          <span key={idx}>{`pizza card №${idx + 1}`}</span>
        ))}
      </div>
    </>
  );
};
