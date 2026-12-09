# Tracking plan: format and rules

## Convention (default; keep the product's own if it already has a consistent one)

- Events: `Object Action`, Title Case, past tense: `Property Viewed`, `Lead Submitted`, `Filter Applied`.
- Properties: `snake_case`, singular, typed: `compound_id` (number), `price_egp` (number), `filter_name` (string),
  `is_resale` (boolean), `viewed_at` (datetime).
- One event per user action; variations are properties, never new events.
- IDs as numbers, money in EGP as numbers, lists as lists, no free text in high-cardinality properties.

## Sheet tabs and columns

**Events**

| event | trigger (when exactly it fires) | properties (comma list) | platform | key flow | owner | status | volume 90d | last seen | action | notes |

`status`: keep / rename / merge into <event> / delete / add (missing) / fix (not firing).

**Properties**

| property | type | example | allowed values / format | on events | super? | owner | status | action |

**Super & Profile**

| name | scope (super / profile) | type | set when | why (which breakdown or cohort it enables) | status |

Minimum super properties: `platform`, `app_version`, `user_type`, `logged_in`, `product_area`.
Minimum profile properties: `role` or persona, `city`, `signup_date`, `first_platform`; personal data only as the
company policy allows (ask).

**Fix list**

| # | priority | problem | evidence | fix | who (PM in Lexicon / developer) | effort S/M/L |

## Priorities

- **P1**: a key funnel can't be built, a persona or cohort can't be broken down, a key event is dead.
- **P2**: duplicates splitting one action's numbers, data in event names, wrong types on key properties.
- **P3**: naming breaks, unused properties, descriptions missing in Lexicon.
