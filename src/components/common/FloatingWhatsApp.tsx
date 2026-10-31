import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Copy, Check } from 'lucide-react';
import { SITE_CONFIG, whatsappNumber } from '../../config/siteConfig';
import { logAnalyticsEvent } from '../../utils/analytics';

/**
 * Checks if the current time falls within business hours in Indian Standard Time (IST):
 * 9:00 AM – 6:00 PM IST (UTC+05:30)
 */
const checkIsBusinessHoursIST = (): boolean => {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const hour = parseInt(parts.find(p => p.type === 'hour')?.value || '0', 10);
    const minute = parseInt(parts.find(p => p.type === 'minute')?.value || '0', 10);

    const currentMinutes = hour * 60 + minute;
    const startMinutes = 9 * 60;   // 09:00 AM IST (540 mins)
    const endMinutes = 18 * 60;    // 06:00 PM IST (1080 mins)

    return currentMinutes >= startMinutes && currentMinutes < endMinutes;
  } catch {
    // Fallback using UTC offset: IST is UTC + 5 hours 30 mins (+330 mins)
    const now = new Date();
    const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    const istMinutes = (utcMinutes + 330) % 1440;
    return istMinutes >= 540 && istMinutes < 1080;
  }
};

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(() => checkIsBusinessHoursIST());
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const copiedResetTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Exact target phone numbers for clipboard and display
  const targetPhoneNumber = '+91 7209216246';
  const rawNumberToCopy = '+91 7209216246';

  // Interaction Timing & Hover Intent Refs
  const pressStartTimeRef = useRef<number | null>(null);
  const lastInteractionModeRef = useRef<string>('mouse');
  const hoverStartTimeRef = useRef<number | null>(null);
  const hoverCountRef = useRef<number>(0);
  const cumulativeHoverTimeRef = useRef<number>(0);
  const hasConvertedInCurrentHoverRef = useRef<boolean>(false);
  const activeElementTargetRef = useRef<string>('widget');

  // Calculates click or press-and-hold duration in milliseconds
  const getClickDuration = useCallback((): number => {
    if (pressStartTimeRef.current !== null) {
      const duration = Math.max(0, Math.round(performance.now() - pressStartTimeRef.current));
      pressStartTimeRef.current = null;
      return duration;
    }
    return 0;
  }, []);

  // Tracks pointer press down across mouse, touch, and pen
  const handlePointerDown = useCallback((e: React.PointerEvent, targetName?: string) => {
    pressStartTimeRef.current = performance.now();
    lastInteractionModeRef.current = e.pointerType || 'pointer';
    if (targetName) {
      activeElementTargetRef.current = targetName;
    }
  }, []);

  // Tracks keyboard press (Enter or Space)
  const handleKeyDown = useCallback((e: React.KeyboardEvent, targetName?: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      pressStartTimeRef.current = performance.now();
      lastInteractionModeRef.current = 'keyboard';
      if (targetName) {
        activeElementTargetRef.current = targetName;
      }
    }
  }, []);

  // Periodically re-evaluate IST business hours every 60 seconds
  useEffect(() => {
    setIsOnline(checkIsBusinessHoursIST());

    const interval = setInterval(() => {
      setIsOnline(checkIsBusinessHoursIST());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Scroll listener: Trigger entry animation when scrolling past the hero section (~320px)
  useEffect(() => {
    const handleScroll = () => {
      // Reveal widget when user scrolls past the hero section (> 300px threshold)
      const pastHero = window.scrollY > 300;
      setIsVisible(pastHero);
    };

    // Check initial position on mount
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
      if (copiedResetTimeoutRef.current) clearTimeout(copiedResetTimeoutRef.current);
    };
  }, []);

  const statusText = isOnline ? 'We are online' : 'Leave a message';
  const hoursSubtext = isOnline 
    ? '9 AM - 6 PM IST • Quick reply' 
    : 'Outside 9 AM - 6 PM IST';

  // Target WhatsApp chat URL
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    isOnline
      ? 'Hi Infinotel, I saw your website and would like to chat with your team.'
      : 'Hi Infinotel, I am leaving a message outside business hours and would like to know more.'
  )}`;

  /**
   * Hover-intent entry handler: Begins dwell timer and increments hover session count
   */
  const handleWidgetMouseEnter = useCallback((targetName = 'widget') => {
    if (hoverStartTimeRef.current === null) {
      hoverStartTimeRef.current = performance.now();
      hasConvertedInCurrentHoverRef.current = false;
      hoverCountRef.current += 1;
    }
    activeElementTargetRef.current = targetName;
    setShowTooltip(true);
  }, []);

  /**
   * Hover-intent exit handler: Computes dwell duration and evaluates intent classification
   */
  const handleWidgetMouseLeave = useCallback(() => {
    setShowTooltip(false);

    if (hoverStartTimeRef.current !== null) {
      const dwellMs = Math.max(0, Math.round(performance.now() - hoverStartTimeRef.current));
      cumulativeHoverTimeRef.current += dwellMs;

      // Filter out accidental cursor flybys (< 120ms) to maintain clean telemetry
      if (dwellMs >= 120) {
        let intentClassification = 'casual_glance';
        if (dwellMs >= 2500) {
          intentClassification = 'sustained_consideration';
        } else if (dwellMs >= 1000) {
          intentClassification = 'high_intent';
        } else if (dwellMs >= 400) {
          intentClassification = 'evaluating_presence';
        }

        logAnalyticsEvent('whatsapp_hover_intent', {
          source: 'floating_whatsapp_widget',
          hover_dwell_ms: dwellMs,
          cumulative_hover_dwell_ms: cumulativeHoverTimeRef.current,
          hover_count: hoverCountRef.current,
          intent_classification: intentClassification,
          converted_to_click: hasConvertedInCurrentHoverRef.current,
          last_active_element: activeElementTargetRef.current,
          status: isOnline ? 'online' : 'outside_business_hours',
          status_text: statusText,
          target_phone: targetPhoneNumber,
        });
      }

      hoverStartTimeRef.current = null;
    }
  }, [isOnline, statusText, targetPhoneNumber]);

  /**
   * Copies the WhatsApp number to the user's clipboard and triggers a toast notification
   * while logging click duration and hover-to-click latency.
   */
  const handleCopyNumber = useCallback(async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    const clickDurationMs = getClickDuration();
    const now = performance.now();
    const hoverToClickLatencyMs = hoverStartTimeRef.current !== null
      ? Math.max(0, Math.round(now - hoverStartTimeRef.current))
      : 0;

    hasConvertedInCurrentHoverRef.current = true;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(rawNumberToCopy);
      } else {
        // Fallback for environments where navigator.clipboard might be restricted
        const tempTextArea = document.createElement('textarea');
        tempTextArea.value = rawNumberToCopy;
        tempTextArea.style.position = 'fixed';
        tempTextArea.style.opacity = '0';
        document.body.appendChild(tempTextArea);
        tempTextArea.focus();
        tempTextArea.select();
        document.execCommand('copy');
        document.body.removeChild(tempTextArea);
      }

      setCopied(true);
      setShowToast(true);

      logAnalyticsEvent('whatsapp_copy_number', {
        number: rawNumberToCopy,
        source: 'floating_whatsapp_widget',
        click_duration_ms: clickDurationMs,
        hover_to_click_latency_ms: hoverToClickLatencyMs,
        cumulative_hover_dwell_ms: cumulativeHoverTimeRef.current + hoverToClickLatencyMs,
        hover_count: hoverCountRef.current,
        interaction_mode: lastInteractionModeRef.current,
        status: isOnline ? 'online' : 'outside_business_hours',
        timestamp: new Date().toISOString(),
      });

      if (copiedResetTimeoutRef.current) clearTimeout(copiedResetTimeoutRef.current);
      copiedResetTimeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2500);

      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
      toastTimeoutRef.current = setTimeout(() => {
        setShowToast(false);
      }, 3200);
    } catch (err) {
      console.error('Failed to copy WhatsApp number', err);
    }
  }, [rawNumberToCopy, isOnline, getClickDuration]);

  /**
   * Logs the user's intent to the analytics endpoint whenever the WhatsApp button or wrapper is clicked,
   * including exact click/hold duration and hover dwell latency.
   */
  const handleLogWhatsAppClick = (eventOrigin: string) => {
    const clickDurationMs = getClickDuration();
    const now = performance.now();
    const hoverToClickLatencyMs = hoverStartTimeRef.current !== null
      ? Math.max(0, Math.round(now - hoverStartTimeRef.current))
      : 0;

    hasConvertedInCurrentHoverRef.current = true;

    const intentStrength =
      hoverToClickLatencyMs === 0
        ? 'instant_direct'
        : hoverToClickLatencyMs < 400
        ? 'rapid_click'
        : hoverToClickLatencyMs < 1500
        ? 'deliberate_conversion'
        : 'sustained_consideration';

    logAnalyticsEvent('whatsapp_click', {
      source: 'floating_whatsapp_widget',
      event_origin: eventOrigin,
      intent: 'initiate_whatsapp_chat',
      status: isOnline ? 'online' : 'outside_business_hours',
      statusText,
      targetPhone: SITE_CONFIG.whatsappNumber,
      click_duration_ms: clickDurationMs,
      hover_to_click_latency_ms: hoverToClickLatencyMs,
      cumulative_hover_dwell_ms: cumulativeHoverTimeRef.current + hoverToClickLatencyMs,
      hover_count: hoverCountRef.current,
      hover_intent_strength: intentStrength,
      interaction_mode: lastInteractionModeRef.current,
      clientLocalTime: new Date().toISOString(),
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          initial={{ opacity: 0, scale: 0.75, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 24 }}
          transition={{
            type: 'spring',
            stiffness: 280,
            damping: 22,
          }}
          onClick={() => handleLogWhatsAppClick('wrapper')}
          onPointerDown={(e) => handlePointerDown(e, 'wrapper')}
          onMouseEnter={() => handleWidgetMouseEnter('wrapper')}
          onMouseLeave={handleWidgetMouseLeave}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-3 select-none"
          aria-label="Floating WhatsApp Help"
        >
          {/* Toast Notification Confirmation for Number Copied */}
          <AnimatePresence>
            {showToast && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-full right-0 mb-3 pointer-events-auto flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#091124] border border-emerald-500/60 shadow-2xl shadow-emerald-950/70 backdrop-blur-md z-50 whitespace-nowrap"
                role="status"
                aria-live="polite"
              >
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-white tracking-wide">
                    Number copied to clipboard!
                  </span>
                  <span className="text-[11px] text-emerald-300 font-mono font-medium">
                    {targetPhoneNumber}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Desktop Status Tooltip / Interactive Card */}
          <div 
            onMouseEnter={() => handleWidgetMouseEnter('status_card')}
            onPointerDown={(e) => handlePointerDown(e, 'status_card')}
            className={`hidden md:flex flex-col gap-2 bg-[#0A1128]/95 border ${
              isOnline ? 'border-emerald-500/35 shadow-emerald-950/40' : 'border-amber-500/30 shadow-amber-950/30'
            } backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-2xl transition-all duration-300 ${
              showTooltip ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-3 pointer-events-none'
            }`}
            role="status"
            aria-live="polite"
          >
            {/* Top Row: Pulsing Status Dot & Text */}
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center flex-shrink-0">
                <span 
                  className={`w-2.5 h-2.5 rounded-full ${
                    isOnline ? 'bg-emerald-400' : 'bg-amber-400'
                  }`} 
                />
                {isOnline && (
                  <span className="absolute w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping opacity-75" />
                )}
              </div>

              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-white tracking-wide">
                  {statusText}
                </span>
                <span className="text-[10px] text-slate-300 font-medium">
                  {hoursSubtext}
                </span>
              </div>
            </div>

            {/* Clickable WhatsApp Number with Copy Action */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3">
              <span className="text-[10px] text-slate-400 font-medium">WhatsApp:</span>
              <button
                type="button"
                onClick={handleCopyNumber}
                onPointerDown={(e) => handlePointerDown(e, 'desktop_copy_button')}
                onKeyDown={(e) => handleKeyDown(e, 'desktop_copy_button')}
                className="group/copy inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/5 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/40 transition-colors text-xs font-mono font-medium text-emerald-400 hover:text-emerald-300 cursor-pointer active:scale-95"
                title="Click to copy WhatsApp number (+91 7209216246)"
                aria-label={`Copy WhatsApp number ${targetPhoneNumber} to clipboard`}
              >
                <span>{targetPhoneNumber}</span>
                {copied ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3 text-slate-400 group-hover/copy:text-emerald-300 transition-colors" />
                )}
              </button>
            </div>
          </div>

          {/* Floating WhatsApp Action Button */}
          <div className="relative">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleLogWhatsAppClick('button')}
              onPointerDown={(e) => handlePointerDown(e, 'action_button')}
              onKeyDown={(e) => handleKeyDown(e, 'action_button')}
              onMouseEnter={() => handleWidgetMouseEnter('action_button')}
              onFocus={() => handleWidgetMouseEnter('action_button')}
              onBlur={handleWidgetMouseLeave}
              className="group relative w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-xl shadow-emerald-500/30 hover:shadow-emerald-400/50 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
              aria-label={`Chat on WhatsApp with Infinotel at +91 7209216246 - ${statusText} (9 AM - 6 PM IST)`}
              title={`Chat on WhatsApp (${targetPhoneNumber}): ${statusText} (9 AM - 6 PM IST)`}
            >
              {/* Ambient ping ring when online */}
              {isOnline && (
                <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-40 animate-ping pointer-events-none" />
              )}

              {/* WhatsApp Icon */}
              <MessageCircle className="w-7 h-7 relative z-10" />

              {/* Corner Time-Based Status Badge (visible on all screens including mobile) */}
              <span
                className={`absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-[#070C1E] flex items-center justify-center z-20 ${
                  isOnline ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
                title={`${statusText} (9 AM - 6 PM IST)`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isOnline ? 'bg-emerald-950 animate-pulse' : 'bg-amber-950'
                  }`}
                />
              </span>
            </a>

            {/* Mobile quick-copy chip when hovered or tapped */}
            <div className="md:hidden absolute bottom-full right-0 mb-2 pointer-events-auto">
              <button
                type="button"
                onClick={handleCopyNumber}
                onPointerDown={(e) => handlePointerDown(e, 'mobile_copy_button')}
                onKeyDown={(e) => handleKeyDown(e, 'mobile_copy_button')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 border border-emerald-500/40 text-[11px] font-mono text-emerald-300 shadow-lg backdrop-blur-sm active:scale-95 cursor-pointer whitespace-nowrap"
                title="Tap to copy +91 7209216246"
              >
                <span>+91 7209216246</span>
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-emerald-400/80" />}
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

