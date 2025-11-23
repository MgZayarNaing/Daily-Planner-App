import notifee from '@notifee/react-native';

export async function scheduleTaskNotification(title, date) {
  await notifee.requestPermission();

  const trigger = {
    type: 'timestamp',
    timestamp: date.getTime(),
  };

  return await notifee.createTriggerNotification(
    {
      title: 'Task Reminder',
      body: title,
      android: { channelId: 'default' },
    },
    trigger
  );
}
