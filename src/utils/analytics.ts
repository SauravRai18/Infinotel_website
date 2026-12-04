/**
 * Lightweight analytics event dispatcher.
 * Dispatches client events to the /api/analytics endpoint using navigator.sendBeacon
 * or keepalive fetch, logging user intents (e.g. WhatsApp clicks, CTA engagements).
 */
export interface AnalyticsPayload {
  event: string;
  source?: string;
  intent?: string;
  status?: string;
  statusText?: string;
  targetPhone?: string;
  timestamp?: string;
  url?: string;
  // Click duration & interaction timing
  click_duration_ms?: number;
  hover_to_click_latency_ms?: number;
  interaction_mode?: string;
  interaction_type?: string;
  button_variant?: string;
  conversion_category?: string;
  viewport_context?: string;
  event_origin?: string;
  // Individual interaction counters
  desktop_copy_clicks?: number;
  mobile_copy_clicks?: number;
  total_copy_clicks?: number;
  chat_button_clicks?: number;
  call_button_clicks?: number;
  // Hover intent metrics
  hover_dwell_ms?: number;
  cumulative_hover_dwell_ms?: number;
  hover_count?: number;
  intent_classification?: string;
  high_intent_pulse_active?: boolean;
  converted_to_click?: boolean;
  [key: string]: unknown;
}

export const logAnalyticsEvent = async (
  eventName: string,
  payload: Record<string, unknown> = {}
): Promise<void> => {
  const data: AnalyticsPayload = {
    event: eventName,
    ...payload,
    timestamp: new Date().toISOString(),
    url: typeof window !== 'undefined' ? window.location.href : '',
  };

  try {
    const jsonString = JSON.stringify(data);

    // Prefer navigator.sendBeacon for fast, non-blocking delivery
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([jsonString], { type: 'application/json' });
      const queued = navigator.sendBeacon('/api/analytics', blob);
      if (queued) {
        return;
      }
    }

    // Fallback to fetch with keepalive
    await fetch('/api/analytics', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: jsonString,
      keepalive: true,
    });
  } catch (error) {
    // Non-blocking catch to ensure outbound navigation is never interrupted
    console.info('[Analytics]', eventName, data);
  }
};
