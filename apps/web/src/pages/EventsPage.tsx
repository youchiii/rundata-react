import { useQuery } from '@tanstack/react-query';
import ky from 'ky';
import { Event } from 'shared';

const fetchEvents = async (): Promise<Event[]> => {
  const response = await ky.get('/api/events', { prefixUrl: 'http://localhost:8080' }).json();
  // TODO: Add Zod parsing for runtime type safety
  return response as Event[];
};

export function EventsPage() {
  const { data, error, isLoading } = useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error fetching events: {error.message}</div>;
  }

  return (
    <div>
      <h1>Events</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Kind</th>
            <th>Start</th>
            <th>End</th>
            <th>Team</th>
            <th>Player</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((event) => (
            <tr key={event.id}>
              <td>{event.id}</td>
              <td>{event.kind}</td>
              <td>{event.start}</td>
              <td>{event.end}</td>
              <td>{event.team}</td>
              <td>{event.player}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
