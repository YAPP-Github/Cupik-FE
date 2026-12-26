import { init } from "@sentry/nextjs";

import { SENTRY_OPTIONS } from "@/shared/error-monitoring";

init(SENTRY_OPTIONS);
