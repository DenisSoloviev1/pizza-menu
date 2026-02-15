import { IconName } from '@/shared/ui/icon';

type TabsConfigType = {
  key: string;
  text: string;
  icon: IconName;
};

export const tabsConfig: TabsConfigType[] = [
  {
    key: 'all',
    text: 'Все',
    icon: 'AllIcon',
  },
  {
    key: 'hot',
    text: 'Острые',
    icon: 'HotPepperIcon',
  },
  {
    key: 'ham',
    text: 'Мясные',
    icon: 'HamIcon',
  },
  {
    key: 'cheese',
    text: 'Сырные',
    icon: 'CheeseIcon',
  },
  {
    key: 'vegan',
    text: 'Веганские',
    icon: 'CarrotIcon',
  },
];
