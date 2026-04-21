# LLM07:2025 System Prompt Leakage

Source: https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/

## Overview

The system prompt leakage vulnerability refers to risks that "system prompts or instructions used to steer the behavior of the model can also contain sensitive information that was not intended to be discovered."

**Key Principle:** System prompts should not function as security controls, nor should they store sensitive data like credentials or connection strings.

## Critical Distinction

The document emphasizes that "disclosure of the system prompt itself does not present the real risk — the security risk lies with the underlying elements." Even without exact prompt disclosure, attackers can determine guardrails through interaction and observation.

## Common Risk Examples

### 1. Exposure of Sensitive Functionality
System prompts may reveal "sensitive system architecture, API keys, database credentials, or user tokens" that attackers can exploit for unauthorized access.

### 2. Exposure of Internal Rules
Prompts revealing internal decision-making processes enable attackers to "exploit weaknesses or bypass controls in the application."

### 3. Revealing of Filtering Criteria
Prompts instructing models to reject certain content can expose filtering mechanisms to attackers.

### 4. Disclosure of Permissions and User Roles
Role structures and permission levels disclosed in prompts enable "privilege escalation attack" attempts.

## Prevention & Mitigation Strategies

1. **Separate Sensitive Data** – Avoid embedding API keys, auth tokens, database names, or role structures in system prompts; externalize to systems the model cannot access.
2. **Avoid System Prompt Reliance** – Don't rely on prompts for strict behavior control; implement external systems for content filtering and safety measures.
3. **Implement Guardrails** – Deploy independent systems outside the LLM to inspect outputs and verify compliance with expectations.
4. **Enforce Controls Independently** – "Critical controls such as privilege separation, authorization bounds checks, and similar must not be delegated to the LLM."

## Example Attack Scenarios

**Scenario 1:** Credentials embedded in system prompts are leaked, allowing attackers to misuse them for other purposes.

**Scenario 2:** Attackers extract prompts prohibiting offensive content or code execution, then bypass these restrictions through prompt injection to enable remote code execution attacks.

## References

- MITRE ATLAS: AML.T0051.000 – LLM Prompt Injection: Direct (Meta Prompt Extraction)
- Additional resources on prompt security and leaked system prompts available through referenced GitHub repositories and security platforms.
