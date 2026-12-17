# ConvertFlow GTM Event Listener

**Free Google Tag Manager listener that pushes one `convertflow_form_submit` event to the dataLayer when a visitor submits a ConvertFlow form, survey or quiz.**

![ConvertFlow GTM Event Listener](docs/banner.png)

Full guide, videos and the advanced version: **https://mdniamul.com/gtm-event-listeners/convertflow-gtm-listener/**

Use it for ConvertFlow tracking in GA4, Google Ads conversions and Meta Pixel leads. It works with ConvertFlow pop-ups, sticky bars, inline embeds and landing pages on any page where your GTM container runs. It listens to ConvertFlow's own `cfSubmit` JavaScript event.

## What it pushes

```js
window.dataLayer.push({
  event: 'convertflow_form_submit',
  form_id: '4521',               // ConvertFlow campaign ID
  form_name: 'Spring Sale Popup', // campaign name
  page_path: '/pricing/'
});
```

## Built-in safety checks

- Fires only on ConvertFlow's `cfSubmit` event, so button clicks (`cfConversion`) are not counted as leads.
- Runs once even if the tag is added twice.
- Ignores empty or broken events that carry no ConvertFlow campaign.
- One push per campaign per page view, so a multi-step form counts once and a double fire is ignored.

## Install (6 steps)

1. Copy the code from `convertflow-gtm-listener.html`.
2. In GTM go to Tags → New → Custom HTML and paste it.
3. Trigger: All Pages (or the pages that show your ConvertFlow campaigns). Save.
4. Create a Custom Event trigger `CE - convertflow_form_submit` with event name `convertflow_form_submit`.
5. Add that trigger to your GA4 event, Google Ads conversion and Meta Pixel Lead tags.
6. Test a lead in GTM Preview, check the event shows up once, then publish.

If you use a ConvertFlow hosted landing page, add the same GTM container to that page too.

## Files

| File | What it is |
|---|---|
| `convertflow-gtm-listener.html` | The listener, ready for a GTM Custom HTML tag |
| `convertflow-gtm-listener.js` | The same code without `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |
| `docs/banner.png` | Banner |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/convertflow-gtm-listener/#install-video
- What the advanced code collects: https://mdniamul.com/gtm-event-listeners/convertflow-gtm-listener/#advanced

## Advanced version

The advanced listener adds:

- Campaign type, A/B variant, step number and name, element type and button text
- Email, phone, first and last name, company, job title, website and address fields, plus custom field names
- SHA-256 hashed email, phone, name, city, state, zip and country for Google Ads Enhanced Conversions and Meta CAPI
- UTM source, medium and campaign, plus ad click IDs (gclid, gbraid, wbraid, fbclid, ttclid, msclkid, li_fat_id and more)
- Marketing cookies (_ga, _gcl_au, _fbp, _fbc, _uetsid, _ttp, hubspotutk and more) and the ConvertFlow visitor token
- IP address and location with 3 providers, device and browser details, landing page and referrers
- `event_id` for deduplication, plus client_id, session_id and external_id
- Saves the lead if ConvertFlow redirects before the push finished, and sends it on the next page
- Consent check, a PDF setup guide and a GTM import file with 104 ready Data Layer Variables

Price on request. Message me on [WhatsApp](https://wa.me/8801776485758), [book a call](https://calendly.com/mdniamul), or see the full [GTM event listener library](https://mdniamul.com/gtm-event-listeners/).

## Troubleshooting

- **No event:** check the campaign shows on a page where your GTM container runs.
- **No event on a ConvertFlow landing page:** GTM is not installed on that landing page.
- **Two events per lead:** an older ConvertFlow listener is still published. Remove it.
- **See the raw data:** run this in the browser console, then submit the form:
  ```js
  window.addEventListener('cfSubmit', function(e){ console.log('ConvertFlow submit', e.detail); });
  ```

## About

Made by **MD Niamul**, Conversion Tracking and Server-Side Tracking Specialist (GA4, GTM, sGTM, Stape Partner). Website: [mdniamul.com](https://mdniamul.com)

## License

MIT. See [LICENSE](LICENSE).
