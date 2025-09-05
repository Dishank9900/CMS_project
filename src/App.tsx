import { Button, Card, CardBody } from "@heroui/react";
import { useAppDispatch, useAppSelector } from "./hooks";
import { increment } from "./features/counter/counterSlice";

export default function App() {
  const count = useAppSelector((s) => s.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className='min-h-dvh bg-gray-50 dark:bg-gray-900 text-foreground grid place-items-center p-6'>
      <Card className='w-full max-w-md'>
        <CardBody className='space-y-4'>
          <h1 className='text-2xl font-semibold'>CMS Project</h1>
          <p className='text-sm '>demo</p>
          <div className='flex items-center gap-3'>
            <Button
              color='primary'
              variant='ghost'
              onPress={() => dispatch(increment())}
            >
              Increment
            </Button>
            <span className='text-lg font-mono'>count: {count}</span>
          </div>
          <Button
            variant='flat'
            className='dark:bg-default-100'
            onPress={() => document.documentElement.classList.toggle("dark")}
          >
            Toggle Dark
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}
