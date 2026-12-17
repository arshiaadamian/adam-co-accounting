import { CONTACT } from './ContactInfo';

// "Or call us at …" line that sits under the button in the dark CTA banners,
// for people who'd rather just pick up the phone.
export default function CallLine() {
  return (
    <p className="mt-5 text-sm text-mist">
      Or call us at{' '}
      <a
        href={CONTACT.phoneHref}
        className="text-sand underline decoration-mist/40 underline-offset-4 hover:decoration-sand transition-colors"
      >
        {CONTACT.phoneDisplay}
      </a>
    </p>
  );
}
