import type { Booking } from "@/lib/bookings-api";
import { intlLocale, t } from "@/i18n";

/**
 * The client's answer to their reminder, as a mark small enough for a
 * calendar block — beside ArrivedDot, and in the same spirit: a barber
 * glancing at the afternoon is asking "who's actually coming?", not
 * reading a label.
 *
 * A check for "said they're coming", a hollow ring for "asked, no answer
 * yet". Nothing at all for "not asked" — that is the normal state of a
 * booking made yesterday for next week, and drawing it would make every
 * block look like a warning. Nothing either once they have arrived: the
 * green dot says more than the check ever did.
 *
 * The time is in the tooltip and the screen-reader text; the appointment
 * modal shows it as a pill.
 */
export function ReplyMark({
  booking,
}: {
  booking: Pick<
    Booking,
    "attendance" | "customerConfirmedAt" | "remindedAt" | "checkedInAt" | "status"
  >;
}) {
  if (booking.checkedInAt || booking.status !== "confirmed" || !booking.attendance) return null;
  const label = replyLabel(booking);

  if (booking.attendance === "confirmed") {
    return (
      <span title={label} className="me-1 inline-block shrink-0 align-middle text-tn-success">
        <svg aria-hidden width="9" height="9" viewBox="0 0 10 10" fill="none" className="block">
          <path
            d="M1.5 5.2 4 7.6 8.5 2.4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="sr-only">{label}</span>
      </span>
    );
  }
  return (
    <span
      title={label}
      className="me-1 inline-block h-[7px] w-[7px] shrink-0 rounded-full border-[1.5px] border-tn-gold align-middle"
    >
      <span className="sr-only">{label}</span>
    </span>
  );
}

function clock(iso: string | null): string {
  return iso
    ? new Date(iso).toLocaleTimeString(intlLocale(), { hour: "numeric", minute: "2-digit" })
    : "";
}

/** "Client confirmed 2:14 PM" / "Reminded 9:00 AM — no reply yet". */
export function replyLabel(
  booking: Pick<Booking, "attendance" | "customerConfirmedAt" | "remindedAt">,
): string {
  if (booking.attendance === "confirmed") {
    return t("Client confirmed {{time}}", { time: clock(booking.customerConfirmedAt) });
  }
  if (booking.attendance === "awaiting_reply") {
    return t("Reminded {{time}} — no reply yet", { time: clock(booking.remindedAt) });
  }
  return "";
}
