import { Spinner } from '@heroui/spinner';

export default function Loading() {
  return (
    <div className='bg-page fixed inset-0 flex items-center justify-center'>
      <Spinner color='primary' size='lg' />
    </div>
  );
}
