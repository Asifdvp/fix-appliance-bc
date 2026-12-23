import { HONEYPOT_FIELD } from "@/constants";

/**
 * A field hidden from people and from assistive technology. Bots fill in every field; the server answers them
 * normally and drops the request (spec 026). The odd name keeps browser autofill away from it.
 */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="sr-only">
      <label>
        Leave this field empty
        <input name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
