import { growthGuides } from './growth-guides';
export interface GuideSection { id: string; heading: string; html: string; }
export interface Guide { slug: string; title: string; shortTitle: string; category: string; description: string; intro: string; readMinutes: number; converter?: boolean; tool?: 'rtp'; sections: GuideSection[]; sources: { label: string; url: string }[]; }
export const CONTENT_DATE = '2026-12-02';
export const guides: Guide[] = [
  {
    "slug": "wbbl-final-2026-date-time-australia",
    "title": "WBBL Final 2026: Date, Start Time & Australian Time Zones",
    "shortTitle": "WBBL final: 5 December",
    "category": "Cricket",
    "description": "WBBL 2026 final date, North Sydney Oval venue and start times for Sydney, Melbourne, Brisbane, Adelaide, Darwin and Perth, plus the finals pathway.",
    "intro": "The WBBL|12 final is scheduled for Saturday 5 December 2026 at North Sydney Oval. This quick guide separates the confirmed final details from the opponent still being decided through the Challenger.",
    "readMinutes": 4,
    "sections": [
      {
        "id": "key-details",
        "heading": "WBBL 2026 final at a glance",
        "html": "<div class=\"table-wrap\"><table><thead><tr><th>Detail</th><th>Confirmed schedule</th></tr></thead><tbody><tr><td>Date</td><td>Saturday 5 December 2026</td></tr><tr><td>Venue</td><td>North Sydney Oval, Sydney</td></tr><tr><td>Teams</td><td>Sydney Sixers v winner of the Challenger</td></tr><tr><td>First ball</td><td>7:20 pm AEDT</td></tr></tbody></table></div><p>The fixture is a scheduled start, rather than a live match-status feed. Use Cricket Australia's match centre below for the latest opponent, weather changes and result.</p>"
      },
      {
        "id": "local-times",
        "heading": "What time does the final start in my city?",
        "html": "<div class=\"table-wrap\"><table><thead><tr><th>City</th><th>Saturday 5 December</th></tr></thead><tbody><tr><td>Sydney, Melbourne, Canberra, Hobart</td><td>7:20 pm AEDT</td></tr><tr><td>Brisbane</td><td>6:20 pm AEST</td></tr><tr><td>Adelaide</td><td>6:50 pm ACDT</td></tr><tr><td>Darwin</td><td>5:50 pm ACST</td></tr><tr><td>Perth</td><td>4:20 pm AWST</td></tr></tbody></table></div><p>These are conversions of the same scheduled first ball. A Sydney evening fixture can still be a Perth afternoon fixture. Save the city-specific time in your calendar instead of copying a bare “7:20” from a preview.</p><p>Our <a href=\"/guides/australian-sport-time-zones/\">Australian sports time-zone guide</a> includes a city selector for the finals schedule.</p>"
      },
      {
        "id": "finals-path",
        "heading": "How the Challenger leads into the final",
        "html": "<p>The Challenger is scheduled for Thursday 3 December at the WACA Ground: Perth Scorchers against the Knockout winner, with first ball at 7:10 pm AEDT (4:10 pm in Perth). Its winner earns the remaining final place.</p><p>Read a bracket from the round name, then the date, then the venue. “Challenger” and “Final” are separate games; a preview of one should not be used as the team list for the other. Check the match centre once the preceding game is complete rather than treating a possible matchup as confirmed.</p>"
      },
      {
        "id": "watch-checks",
        "heading": "Three checks before you follow the game",
        "html": "<ol><li><strong>Confirm the fixture.</strong> Open the official match centre and match its date and venue to your calendar entry.</li><li><strong>Check the latest playing teams.</strong> A season squad and a match-day XI answer different questions.</li><li><strong>Keep the score and stream in context.</strong> A delayed video picture can trail a score feed; refreshing a page does not make the broadcast instantaneous.</li></ol><p>For the next men's domestic season, see the <a href=\"/guides/bbl-2026-27-dates-schedule/\">BBL 2026–27 calendar guide</a>. This page covers the women's competition and does not combine the two schedules.</p>"
      }
    ],
    "sources": [
      {
        "label": "Cricket Australia: WBBL|12 finals schedule",
        "url": "https://www.cricket.com.au/news/4612991/wbbl12-womens-big-bash-league-fun-home-finals-schedule-broadcast-reserve-days-tickets-watch-buy-sixers-scorchers-heat-strikers-renegades"
      },
      {
        "label": "Cricket Australia: official WBBL|12 match centre",
        "url": "https://www.cricket.com.au/matches/series/CA%3A4687/weber-wbbl-12"
      }
    ]
  },
  {
    "slug": "bbl-2026-27-dates-schedule",
    "title": "BBL 2026–27 Dates: Start, Christmas Fixtures & Final",
    "shortTitle": "BBL 2026–27 calendar",
    "category": "Cricket",
    "description": "Plan BBL|16 with the 12 December 2026 opener, first Australian match on 15 December, Christmas Eve fixture and 26 January 2027 final date.",
    "intro": "BBL|16 runs across December 2026 and January 2027. The season opens overseas before the first Australian fixture, so searching only for an Australian opening night can return a different date from the season start.",
    "readMinutes": 4,
    "sections": [
      {
        "id": "calendar",
        "heading": "The key BBL|16 dates",
        "html": "<div class=\"table-wrap\"><table><thead><tr><th>Date</th><th>Calendar entry</th></tr></thead><tbody><tr><td>12 December 2026</td><td>Season opener: Melbourne Renegades v Perth Scorchers, Chennai</td></tr><tr><td>15 December 2026</td><td>First Australian fixture: Brisbane Heat v Sydney Sixers, Gabba</td></tr><tr><td>24 December 2026</td><td>Renegades v Hobart Hurricanes, Junction Oval</td></tr><tr><td>16–17 January 2027</td><td>Final regular-season weekend</td></tr><tr><td>19 January 2027</td><td>Qualifier</td></tr><tr><td>26 January 2027</td><td>Final</td></tr></tbody></table></div><p>Cricket Australia's announced schedule contains 44 games. The official fixture list remains the place to check individual start times and any later changes.</p>"
      },
      {
        "id": "start-date",
        "heading": "Why are there two different opening dates?",
        "html": "<p>12 December is the start of the competition; 15 December is its first match in Australia. Those statements can both be correct. When comparing calendars, check whether “opening night” means the league opener, a team's first home game or the first fixture in a particular country.</p><p>A useful saved calendar entry includes four things: both teams, the ground, the full date with year and a time zone. That makes it much easier to spot a recycled 2025–26 preview in search results.</p>"
      },
      {
        "id": "holiday-planning",
        "heading": "Planning Christmas and January viewing",
        "html": "<p>The Christmas Eve game creates a useful calendar anchor before the Boxing Day period. Add the fixture you actually want to follow rather than blocking out a whole evening from a generic “holiday cricket” headline.</p><p>For January, keep the regular-season finish and finals separate. A team's last league match is not the tournament final, and its position in the table does not by itself confirm a finals venue. Mark uncertain team entries as provisional until the bracket is settled.</p><ul><li>Use the official fixture page for the latest venue and first ball.</li><li>Recheck your saved event if you travel interstate.</li><li>Keep the WBBL and BBL calendars separate: they are different competitions.</li></ul>"
      },
      {
        "id": "time-zones",
        "heading": "Which time zone should I use?",
        "html": "<p>Use the zone printed next to the fixture, not the location of the team you support. A match in another state or overseas can have a different local clock from a Sydney-based preview.</p><p>Our <a href=\"/guides/australian-sport-time-zones/\">Australian time-zone guide</a> explains the summer differences. If you are planning beyond cricket, the <a href=\"/guides/australian-open-2027-dates/\">Australian Open 2027 dates guide</a> separates Opening Week from the main draw.</p>"
      }
    ],
    "sources": [
      {
        "label": "Cricket Australia: BBL|16 schedule announcement",
        "url": "https://www.cricket.com.au/news/4534480/bbl16-big-bash-league-season-schedule-fixture-announced-dates-chennai-christmas-eve-canberra-melbourne-sydney-perth"
      },
      {
        "label": "Cricket Australia: full BBL|16 fixtures",
        "url": "https://www.cricket.com.au/matches/series/CA%3A4691/kfc-bbl-16"
      }
    ]
  },
  {
    "slug": "australian-open-2027-dates",
    "title": "Australian Open 2027 Dates: Opening Week vs Main Draw",
    "shortTitle": "Australian Open 2027 dates",
    "category": "Tennis",
    "description": "Australian Open 2027 runs 10–31 January at Melbourne Park. Compare Opening Week, the 17 January main-draw start and the singles finals weekend.",
    "intro": "The Australian Open's full event window and main draw do not start on the same day. For AO 2027, that distinction matters when planning a visit, arranging time off or saving the tennis schedule.",
    "readMinutes": 4,
    "sections": [
      {
        "id": "dates",
        "heading": "When is the Australian Open in 2027?",
        "html": "<div class=\"table-wrap\"><table><thead><tr><th>Part of the event</th><th>Dates</th></tr></thead><tbody><tr><td>Full event at Melbourne Park</td><td>10–31 January 2027</td></tr><tr><td>Opening Week</td><td>10–16 January 2027</td></tr><tr><td>Kids Tennis Day</td><td>Sunday 10 January 2027</td></tr><tr><td>Main draw begins</td><td>Sunday 17 January 2027</td></tr><tr><td>Singles finals weekend</td><td>30–31 January 2027</td></tr></tbody></table></div><p>These dates come from the tournament's updated announcement. They describe the event window, not a confirmed daily order of play or a guarantee that a particular player will appear in a session.</p>"
      },
      {
        "id": "opening-week",
        "heading": "Opening Week or main draw: which date do you need?",
        "html": "<p>Start with the experience you want. Someone arranging a family day at the precinct is asking a different question from someone looking for the first main-draw singles session. Match that purpose to the event label before choosing a date.</p><p>“The Open starts on 10 January” refers to the broader festival. “Main-draw play starts on 17 January” refers to the tournament draw. Put the label in your calendar title so a forwarded screenshot does not lose that distinction.</p>"
      },
      {
        "id": "planning",
        "heading": "A practical checklist for following the tournament",
        "html": "<ol><li><strong>Choose the phase.</strong> Decide whether you are following Opening Week, the early main draw or the finals weekend.</li><li><strong>Check the actual session.</strong> A date alone does not tell you which court or ticket category is involved.</li><li><strong>Wait for the order of play.</strong> Do not treat a player's entry in the draw as confirmation of a session.</li><li><strong>Allow for a flexible finish.</strong> A match schedule is a sequence of play; an earlier match can affect what follows.</li><li><strong>Save Melbourne time clearly.</strong> Recheck a calendar entry if you will be watching from another city.</li></ol><p>This guide does not attach unannounced matchups or ticket prices to the calendar. Use the tournament's current event and ticket pages when those details are what you need.</p>"
      },
      {
        "id": "australian-time",
        "heading": "Following Melbourne tennis from another state",
        "html": "<p>Melbourne uses AEDT during January. For a clearly labelled <strong>example</strong>, 7:00 pm Melbourne time corresponds to 6:00 pm in Brisbane and 4:00 pm in Perth. This is a conversion example, not an announced AO session start.</p><p>See the <a href=\"/guides/australian-sport-time-zones/\">city time-zone guide</a> for Adelaide and Darwin too. If your summer calendar includes cricket, compare the <a href=\"/guides/bbl-2026-27-dates-schedule/\">BBL 2026–27 key dates</a> without merging the two sports' schedules.</p>"
      }
    ],
    "sources": [
      {
        "label": "Australian Open: updated 2027 dates announcement",
        "url": "https://ausopen.com/articles/news/australian-open-2027-dates-announced"
      },
      {
        "label": "Australian Open: official ticket FAQs",
        "url": "https://ausopen.com/ticket-faqs"
      },
      {
        "label": "NSW Government: Australian daylight saving states",
        "url": "https://www.nsw.gov.au/about-nsw/daylight-saving"
      }
    ]
  },
  {
    "slug": "payid-vs-payto-australia",
    "title": "PayID vs PayTo in Australia: Differences & Pending Payments",
    "shortTitle": "PayID vs PayTo explained",
    "category": "Payments",
    "description": "Understand PayID versus PayTo, bank authorisation, first-payment holds and the details to collect when a payment is pending in Australia.",
    "intro": "PayID and PayTo can both appear in Australian payment conversations, but they describe different parts of a payment. Understanding who starts the transfer and what you authorise is more useful than treating both names as an e-wallet.",
    "readMinutes": 5,
    "sections": [
      {
        "id": "comparison",
        "heading": "PayID and PayTo: a side-by-side comparison",
        "html": "<div class=\"table-wrap\"><table><thead><tr><th>Question</th><th>PayID</th><th>PayTo</th></tr></thead><tbody><tr><td>What is it?</td><td>An identifier linked to a bank account, such as an email or mobile number</td><td>A payment agreement authorised through your bank</td></tr><tr><td>What do you check?</td><td>The recipient name and transfer details</td><td>The business, amount and payment frequency</td></tr><tr><td>Where do you manage it?</td><td>Your bank's payment and PayID settings</td><td>Your bank's PayTo agreement controls</td></tr></tbody></table></div><p>Australian Payments Plus explains each service in its consumer documentation linked below. Neither label by itself confirms that a particular merchant currently supports it.</p>"
      },
      {
        "id": "pending",
        "heading": "Why can a fast payment still be pending?",
        "html": "<p>Separate the bank's status from the merchant's status. A useful way to record an issue is: “My bank shows completed at 3:12 pm; the merchant account still shows pending at 3:20 pm.” Those times are an illustrative example, not a processing promise or an actual customer case.</p><p>CommBank says a first-time payment to a new PayID may be held for up to 24 hours for security checks. That is a bank-specific example, not a universal deadline for every Australian bank or a merchant's withdrawal policy.</p><p>If a payment is waiting, capture its status before trying again. A second transfer creates a second transaction to reconcile; it does not explain what happened to the first.</p>"
      },
      {
        "id": "support-details",
        "heading": "What to include in a payment support request",
        "html": "<ul><li>The amount and currency.</li><li>The payment date, time and time zone.</li><li>The bank or wallet's current status.</li><li>The transaction reference and the merchant reference, if supplied.</li><li>Whether the issue is a deposit, refund or withdrawal.</li></ul><p>For example: “AUD 50 deposit, 2 December at 3:12 pm AEDT, bank status completed, merchant reference ending 4821.” This invented example shows the format only. Send account-specific information through the account's own support channel and omit passwords or one-time login codes.</p>"
      },
      {
        "id": "payto-controls",
        "heading": "What should I check before authorising PayTo?",
        "html": "<p>Read the agreement in your bank before approving it. Check whether it covers one payment or a continuing arrangement. Australian Payments Plus notes that agreements can be managed through bank controls; cancelling one does not automatically cancel the underlying contract with the business.</p><p>For Truedinkumbet, use the methods and terms currently displayed in your account. Our <a href=\"/e-wallet-casino/\">e-wallet payment guide</a> explains the questions to check before making a payment, and the <a href=\"/app-download/\">mobile access guide</a> covers opening the account on a phone.</p>"
      }
    ],
    "sources": [
      {
        "label": "Australian Payments Plus: PayID consumer guide",
        "url": "https://www.auspayplus.com.au/solutions/payid-for-consumer"
      },
      {
        "label": "Australian Payments Plus: PayTo for consumers",
        "url": "https://www.auspayplus.com.au/solutions/payto-for-consumers"
      },
      {
        "label": "CommBank: sending and receiving with PayID",
        "url": "https://www.commbank.com.au/digital-banking/pay-id/send-and-receive-money.html"
      }
    ]
  },
  {
    "slug": "australian-sport-time-zones",
    "title": "Australian Time Zone Converter: Sydney, Perth & AEST",
    "shortTitle": "Australian city time converter",
    "category": "Match planning",
    "description": "Convert a date and time between Sydney, Perth, Brisbane and eight Australian cities. Check AEDT, AEST, AWST, daylight saving and changes of day.",
    "intro": "Convert any date and time between eight Australian cities, then compare the same moment across the country. The selected date controls daylight saving, including Sydney–Perth summer and winter differences.",
    "readMinutes": 4,
    "converter": true,
    "sections": [
      {
        "id": "sydney-perth",
        "heading": "Sydney to Perth time: two hours or three hours?",
        "html": "<p>For these cities, Sydney is three hours ahead of Perth while Sydney observes daylight saving, and two hours ahead during Sydney standard time. Perth remains on AWST. For example, 7:00 pm in Sydney is 4:00 pm in Perth on 2 December 2026, but 5:00 pm in Perth on 2 July 2027.</p><p>Do not enter a Sydney summer clock as AEST when the fixture says AEDT. Select Sydney and the actual date above so the tool resolves the city’s seasonal rules. Both the converted time and date are displayed: a late-night event can move onto a different calendar day.</p>"
      },
      {
        "id": "fixed-zones",
        "heading": "AEDT to AEST, AEST to AWST and AEDT to AWST",
        "html": "<div class=\"table-wrap\"><table><thead><tr><th>Conversion</th><th>Clock difference</th><th>Example</th></tr></thead><tbody><tr><td>AEDT → AEST</td><td>Subtract 1 hour</td><td>7:00 pm → 6:00 pm</td></tr><tr><td>AEST → AWST</td><td>Subtract 2 hours</td><td>7:00 pm → 5:00 pm</td></tr><tr><td>AEDT → AWST</td><td>Subtract 3 hours</td><td>7:00 pm → 4:00 pm</td></tr></tbody></table></div><p>These are conversions between the named offsets. A city does not necessarily use the same abbreviation all year. Brisbane stays on AEST, while Sydney and Melbourne switch between AEST and AEDT.</p>"
      },
      {
        "id": "summer-zones",
        "heading": "Why Sydney and Brisbane show different summer times",
        "html": "<p>NSW, Victoria, South Australia, Tasmania and the ACT observe daylight saving; Queensland, Western Australia and the Northern Territory do not. NSW's current daylight-saving period ends on 4 April 2027.</p><div class=\"table-wrap\"><table><thead><tr><th>City group</th><th>Summer zone</th><th>Difference from Sydney</th></tr></thead><tbody><tr><td>Sydney, Melbourne, Canberra, Hobart</td><td>AEDT, UTC+11</td><td>Same time</td></tr><tr><td>Brisbane</td><td>AEST, UTC+10</td><td>1 hour earlier</td></tr><tr><td>Adelaide</td><td>ACDT, UTC+10:30</td><td>30 minutes earlier</td></tr><tr><td>Darwin</td><td>ACST, UTC+9:30</td><td>1 hour 30 minutes earlier</td></tr><tr><td>Perth</td><td>AWST, UTC+8</td><td>3 hours earlier</td></tr></tbody></table></div><p>The table applies to these cities during the December–January summer period. Do not reuse the Sydney difference for a winter fixture without checking the date.</p>"
      },
      {
        "id": "calendar-method",
        "heading": "A four-part calendar entry that survives interstate travel",
        "html": "<ol><li><strong>Name the event.</strong> Use the round and both teams when confirmed.</li><li><strong>Keep the original time zone.</strong> “7:20 pm AEDT” is more precise than “7:20 pm Australia”.</li><li><strong>Save the date with its year.</strong> Search results can surface an older season with a similar headline.</li><li><strong>Check the converted city.</strong> A device may display your current zone rather than the venue's zone after you travel.</li></ol><p>The converter uses your chosen city, date and local time. It does not fetch fixtures or predict delays. At the end of daylight saving, some local times happen twice: choose the first or second occurrence when prompted. A time skipped when clocks move forward is rejected rather than silently changed.</p>"
      },
      {
        "id": "common-mistakes",
        "heading": "Three common start-time mix-ups",
        "html": "<p><strong>Venue local time versus broadcaster time:</strong> a Perth match can be advertised to a national audience in AEDT. Read the abbreviation before assuming the venue's local clock.</p><p><strong>Match start versus coverage start:</strong> a programme listing may include a preview. Save the actual scheduled first ball or session start if that is what you need.</p><p><strong>Same clock time versus same instant:</strong> 7:20 pm in Sydney and 7:20 pm in Perth are not simultaneous during summer. Use a converted event, not two separate manual reminders.</p><p>Continue with the <a href=\"/guides/wbbl-final-2026-date-time-australia/\">WBBL final guide</a>, <a href=\"/guides/bbl-2026-27-dates-schedule/\">BBL calendar</a> or <a href=\"/guides/australian-open-2027-dates/\">AO 2027 dates</a>.</p>"
      }
    ],
    "sources": [
      {
        "label": "NSW Government: daylight saving dates and participating states",
        "url": "https://www.nsw.gov.au/about-nsw/daylight-saving"
      },
      {
        "label": "Cricket Australia: WBBL|12 finals start times",
        "url": "https://www.cricket.com.au/news/4612991/wbbl12-womens-big-bash-league-fun-home-finals-schedule-broadcast-reserve-days-tickets-watch-buy-sixers-scorchers-heat-strikers-renegades"
      }
    ]
  },
  ...growthGuides,
];
export const guidePath = (slug: string) => `/guides/${slug}/`;

