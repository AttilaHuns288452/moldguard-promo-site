# Contact enquiries via Google Forms

The public contact form posts to the existing MoldGuard enquiry form. No secret or API key is used.

- **Form response endpoint:** `https://docs.google.com/forms/d/e/1FAIpQLSf4Vruzlbu0oIySPNBW33dVq05tpY9ytPglLXfUCvEMlsTyEg/formResponse`
- **Form view:** `https://docs.google.com/forms/d/e/1FAIpQLSf4Vruzlbu0oIySPNBW33dVq05tpY9ytPglLXfUCvEMlsTyEg/viewform`

## Mapping used by the static form

| Site field | Google Forms field |
|---|---|
| Name | `entry.273512640` |
| Email | `emailAddress` |
| Phone | `entry.1363306184` |
| Role (`I am a`) | `entry.638060326` |
| Message | `entry.1184808363` |

The form also currently exposes a second Email question as `entry.1971063990` in its public-load data. The site keeps the sibling integration's verified `emailAddress` mapping for Google's built-in email collector; whether the second question is required or recorded separately is not assumed here. Role is sent directly through `entry.638060326` based on the current public-load data.

The browser POST includes `fvv=1`, `pageHistory=0`, and `fbzx=0`, uses `URLSearchParams`, and runs with `mode: no-cors`. Because that response is opaque, the site's success message means only that the request left the browser. It does not confirm that the team inbox or Responses tab received it. The page keeps a visible direct email fallback at `moldguard.dev.team@gmail.com`.

No real test submission was sent while wiring this static site.
