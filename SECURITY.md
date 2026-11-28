# Security policy

## Reporting a vulnerability

Use the private GitHub Security Advisory form at [Report a vulnerability](https://github.com/draarivpatel-ui/garlic-panic/security/advisories/new). Do not open a public issue, pull request or discussion with exploit details.

Never include a live secret, token, cookie, private key, victim hostname or proprietary payload in a report. Use synthetic values and redacted transcripts.

## Supported versions

| Version | Status |
| --- | --- |
| latest `main` | Supported |

Security fixes are applied to the latest state of the default branch.

## Scope

This policy covers the Garlic Panic browser game, the Godot 4 project files, local persistence, generated audio, fullscreen handling, canvas rendering and the release archives distributed through GitHub.

In scope:

- A cross-site scripting or HTML injection path through game state, local storage, rendered text or interface controls.
- A browser persistence flaw that corrupts another origin or causes attacker-controlled code to execute across a reload.
- An audio, fullscreen, keyboard or pointer handling flaw that traps the user or misrepresents a browser permission state.
- A release archive integrity or substitution flaw tied to this repository.

Out of scope:

- Browser vulnerabilities, operating system compromise or physical access to the machine.
- Gameplay balance, scoring difficulty or visual glitches that do not create a security impact.
- Damage caused by modified copies of the game that do not come from this repository.

## Coordinated disclosure

- Acknowledgment: within 3 business days.
- Initial triage: within 14 calendar days.
- Fix or mitigation target: within 90 calendar days for confirmed reports.
- Coordinated public disclosure: up to 90 days by default, adjusted by mutual agreement when exploitation or user risk requires a different date.
