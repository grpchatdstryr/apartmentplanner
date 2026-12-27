/* ---------- settings: the few things to fill in by hand ----------
   bugForm: the link of the tally form, like "https://tally.so/r/abc123". while it's empty, "report a bug" writes an email instead.
   the form gets these hidden fields, spelled exactly like this: browser, device, screen, version
   coffee: the link of the tip page, like "https://buymeacoffee.com/yourname". while it's empty the coffee link doesn't exist anywhere.
   version: goes along with each report, so you know which build broke. change it when you put a new one live */
const SITE={
  bugForm:"",
  coffee:"",
  email:"feedback@apartmentplanner.org",
  version:"2026.12.27"
};
