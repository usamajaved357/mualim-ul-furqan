import type { GoogleConfig } from './env';
import type { Interval } from './slots';

const CALENDAR_API = 'https://www.googleapis.com/calendar/v3';
const GMAIL_SEND = 'https://gmail.googleapis.com/gmail/v1/users/me/messages/send';

export class GoogleApiError extends Error {}

async function accessToken(config: GoogleConfig): Promise<string> {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: config.clientId,
      client_secret: config.clientSecret,
      refresh_token: config.refreshToken,
      grant_type: 'refresh_token',
    }),
  });
  if (!res.ok) throw new GoogleApiError(`Google token refresh failed (${res.status}): ${await res.text()}`);
  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

async function call<T>(config: GoogleConfig, path: string, body: unknown): Promise<T> {
  const token = await accessToken(config);
  const res = await fetch(`${CALENDAR_API}${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok)
    throw new GoogleApiError(`Google Calendar ${path} failed (${res.status}): ${await res.text()}`);
  return (await res.json()) as T;
}

/** Busy intervals in the owner's calendar between two instants. */
export async function busyIntervals(config: GoogleConfig, from: Date, to: Date): Promise<Interval[]> {
  const data = await call<{ calendars: Record<string, { busy?: { start: string; end: string }[] }> }>(
    config,
    '/freeBusy',
    { timeMin: from.toISOString(), timeMax: to.toISOString(), items: [{ id: config.calendarId }] },
  );
  const busy = Object.values(data.calendars)[0]?.busy ?? [];
  return busy.map((b) => ({ start: new Date(b.start), end: new Date(b.end) }));
}

export interface CalendarEventInput {
  summary: string;
  description: string;
  start: Date;
  end: Date;
  attendee: { email: string; name: string };
  timeZone: string;
  /** Attach a Google Meet link (false for a class held on WhatsApp). */
  meet: boolean;
}

export interface CreatedEvent {
  id: string;
  meetLink: string | null;
  htmlLink: string;
}

/**
 * Creates the event, with a Google Meet link unless the class is on WhatsApp, and invites the attendee. Google then sends the attendee its
 * own calendar invitation, and the event appears in the owner's calendar.
 */
export async function createMeetEvent(
  config: GoogleConfig,
  input: CalendarEventInput,
): Promise<CreatedEvent> {
  const event = await call<{
    id: string;
    htmlLink: string;
    hangoutLink?: string;
    conferenceData?: { entryPoints?: { entryPointType: string; uri: string }[] };
  }>(
    config,
    `/calendars/${encodeURIComponent(config.calendarId)}/events?conferenceDataVersion=${input.meet ? 1 : 0}&sendUpdates=all`,
    {
      summary: input.summary,
      description: input.description,
      start: { dateTime: input.start.toISOString(), timeZone: input.timeZone },
      end: { dateTime: input.end.toISOString(), timeZone: input.timeZone },
      attendees: [{ email: input.attendee.email, displayName: input.attendee.name }],
      ...(input.meet && {
        conferenceData: {
          createRequest: { requestId: crypto.randomUUID(), conferenceSolutionKey: { type: 'hangoutsMeet' } },
        },
      }),
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 24 * 60 },
          { method: 'popup', minutes: 15 },
        ],
      },
    },
  );
  const video = event.conferenceData?.entryPoints?.find((e) => e.entryPointType === 'video')?.uri;
  return { id: event.id, meetLink: event.hangoutLink ?? video ?? null, htmlLink: event.htmlLink };
}

/**
 * Sends an email from the owner's Gmail account. `raw` is a full RFC 2822 message, base64url-encoded.
 * Needs the gmail.send permission: run `npm run google:auth` again if the token predates it.
 */
export async function sendGmail(config: GoogleConfig, raw: string): Promise<void> {
  const token = await accessToken(config);
  const res = await fetch(GMAIL_SEND, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ raw }),
  });
  if (!res.ok) throw new GoogleApiError(`Gmail send failed (${res.status}): ${await res.text()}`);
}
