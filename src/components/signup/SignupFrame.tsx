import { Outlet } from "react-router";
import { LanguageSelect } from "@/components/LanguageMenu";

/**
 * Every signup screen — the invite link, account, plan, receipt,
 * business details and hours — with the language switcher in its top
 * corner.
 *
 * A shop invited in Portuguese arrives in Portuguese (the link's
 * `?lang=`, see src/i18n), and can still switch at any step. Switching
 * reloads into the same step with everything typed so far kept — the
 * onboarding store lives in localStorage — and the switch carries on to
 * Stripe's checkout page (ChoosePlanPage sends the language).
 */
export function SignupFrame() {
  return (
    <div className="relative">
      <div className="absolute end-5 top-5 z-10">
        <LanguageSelect />
      </div>
      <Outlet />
    </div>
  );
}

export default SignupFrame;
