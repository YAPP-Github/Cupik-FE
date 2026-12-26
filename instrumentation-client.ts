import { init } from "@sentry/nextjs";

import {
  isServerReportedError,
  removeEmailsFromEvent,
  SENTRY_OPTIONS,
} from "@/shared/error-monitoring";

init({
  ...SENTRY_OPTIONS,
  beforeSend: (event, { originalException }) =>
    isServerReportedError(originalException) ? null : removeEmailsFromEvent(event),
});
