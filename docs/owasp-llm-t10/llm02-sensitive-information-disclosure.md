# LLM02:2025 Sensitive Information Disclosure

Source: https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/

## Overview

"Sensitive information can affect both the LLM and its application context. This includes personal identifiable information (PII), financial details, health records, confidential business data, security credentials, and legal documents."

LLMs risk exposing sensitive data through their outputs, potentially resulting in unauthorized access, privacy violations, and intellectual property breaches. Users may unknowingly provide sensitive information that could later be disclosed in model outputs.

## Common Examples of Vulnerability

### 1. PII Leakage
Personal identifiable information may be disclosed during LLM interactions.

### 2. Proprietary Algorithm Exposure
Model outputs can reveal proprietary algorithms or training data. Disclosed training data can enable inversion attacks, such as the "Proof Pudding" attack (CVE-2019-20634), allowing attackers to extract sensitive information and circumvent security controls.

### 3. Sensitive Business Data Disclosure
Generated responses might inadvertently include confidential business information.

## Prevention and Mitigation Strategies

### Sanitization
- **Integrate Data Sanitization Techniques:** Scrub or mask sensitive content before training data inclusion
- **Robust Input Validation:** Apply strict methods to detect and filter harmful or sensitive data inputs

### Access Controls
- **Enforce Strict Access Controls:** Limit access based on least privilege principles
- **Restrict Data Sources:** Limit model access to external data sources and ensure secure runtime data orchestration

### Federated Learning and Privacy Techniques
- **Utilize Federated Learning:** Train models using decentralized data across multiple servers or devices
- **Incorporate Differential Privacy:** Add noise to data or outputs to prevent reverse-engineering

### User Education and Transparency
- **Educate Users on Safe LLM Usage:** Provide guidance on avoiding sensitive information input
- **Ensure Transparency in Data Usage:** Maintain clear policies about data retention and allow opt-out options

### Secure System Configuration
- **Conceal System Preamble:** Limit user access to override system settings
- **Reference Security Misconfiguration Best Practices:** Follow OWASP API8:2023 Security Misconfiguration guidelines

### Advanced Techniques
- **Homomorphic Encryption:** Enable secure analysis while keeping data confidential during processing
- **Tokenization and Redaction:** Use pattern matching to detect and redact confidential content

## Example Attack Scenarios

**Scenario #1 - Unintentional Data Exposure:** A user receives another user's personal data due to inadequate data sanitization.

**Scenario #2 - Targeted Prompt Injection:** An attacker bypasses input filters to extract sensitive information.

**Scenario #3 - Data Leak via Training Data:** Negligent data inclusion in training leads to sensitive information disclosure.

## Reference Links

1. Lessons learned from ChatGPT's Samsung leak (Cybernews)
2. AI data leak crisis: New tool prevents company secrets from being fed to ChatGPT (Fox Business)
3. ChatGPT Spit Out Sensitive Data When Told to Repeat 'Poem' Forever (Wired)
4. Using Differential Privacy to Build Secure Models (Neptune Blog)
5. Proof Pudding (CVE-2019-20634) (AVID)

## Related Frameworks and Taxonomies

- AML.T0024.000 – Infer Training Data Membership (MITRE ATLAS)
- AML.T0024.001 – Invert ML Model (MITRE ATLAS)
- AML.T0024.002 – Extract ML Model (MITRE ATLAS)
