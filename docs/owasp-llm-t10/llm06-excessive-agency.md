# LLM06:2025 Excessive Agency

Source: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/

## Overview

An LLM-based system granted agency—the ability to call functions or interface with other systems via extensions (tools, skills, or plugins)—faces vulnerability when that agency becomes excessive. The system's decision about which extension to invoke may be delegated to an LLM agent to determine dynamically based on input or LLM output.

## Definition

"Excessive Agency is the vulnerability that enables damaging actions to be performed in response to unexpected, ambiguous or manipulated outputs from an LLM."

## Common Triggers

- Hallucination/confabulation from poorly-engineered prompts or underperforming models
- Direct/indirect prompt injection from malicious users or compromised extensions
- In multi-agent systems: attacks from malicious peer agents

## Root Causes

The vulnerability typically stems from one or more of:
- Excessive functionality
- Excessive permissions
- Excessive autonomy

## Common Examples of Risks

### Excessive Functionality

**Example 1:** An LLM agent needs document-reading access but receives an extension that also allows modification and deletion.

**Example 2:** A plugin from development phases remains available despite being replaced.

**Example 3:** An open-ended extension fails to filter input instructions, allowing unintended commands beyond the intended operation.

### Excessive Permissions

**Example 4:** "An LLM extension has permissions on downstream systems that are not needed for the intended operation."

**Example 5:** A user-specific operation connects using a privileged account with access beyond that individual user's scope.

### Excessive Autonomy

**Example 6:** "An LLM-based application or extension fails to independently verify and approve high-impact actions."

## Prevention and Mitigation Strategies

### Primary Prevention Methods

1. **Minimize Extensions** — Limit extensions to only those necessary for the system's intended function.
2. **Minimize Extension Functionality** — Implement only the minimum necessary functions within extensions.
3. **Avoid Open-Ended Extensions** — Use granular functionality instead of broad commands like shell execution or URL fetching.
4. **Minimize Extension Permissions** — Grant only the minimum required permissions to downstream systems.
5. **Execute Extensions in User Context** — Track user authorization and ensure actions execute with user-specific credentials and minimal privileges.
6. **Require User Approval** — Implement human-in-the-loop controls for high-impact actions.
7. **Complete Mediation** — Enforce authorization in downstream systems rather than relying on the LLM to decide action legitimacy.
8. **Sanitise LLM Inputs and Outputs** — Apply OWASP ASVS recommendations with strong focus on input sanitization; use SAST and DAST/IAST in development pipelines.

### Damage Limitation Measures

These do not prevent the vulnerability but limit impact:
- Log and monitor LLM extension activity to identify and respond to undesirable actions
- Implement rate-limiting to reduce undesirable action frequency and increase detection opportunity

## Example Attack Scenario

A personal assistant app accessing an individual's mailbox through an extension to summarize emails faces risk. The chosen plugin contains send message functions beyond the required read capability. Via indirect prompt injection, a malicious email tricks the LLM into forwarding sensitive inbox content to an attacker's address.

**Mitigation approaches:**
- Eliminate excessive functionality using read-only mail extensions
- Eliminate excessive permissions via OAuth with read-only scope
- Eliminate excessive autonomy requiring manual user review before sending

Alternative approach: implement rate limiting on mail-sending to reduce damage potential.

## Reference Links

1. [Slack AI data exfil from private channels](https://promptarmor.substack.com/p/slack-ai-data-exfiltration-from-private) — PromptArmor
2. [Rogue Agents: Stop AI From Misusing Your APIs](https://www.twilio.com/en-us/blog/rogue-ai-agents-secure-your-apis) — Twilio
3. [Embrace the Red: Confused Deputy Problem](https://embracethered.com/blog/posts/2023/chatgpt-cross-plugin-request-forgery-and-prompt-injection./) — Embrace The Red
4. [NeMo-Guardrails: Interface guidelines](https://github.com/NVIDIA/NeMo-Guardrails/blob/main/docs/security/guidelines.md) — NVIDIA Github
5. [Simon Willison: Dual LLM Pattern](https://simonwillison.net/2023/Apr/25/dual-llm-pattern/) — Simon Willison
