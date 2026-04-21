# LLM01:2025 Prompt Injection

Source: https://genai.owasp.org/llmrisk/llm01-prompt-injection/

## Overview

"A Prompt Injection Vulnerability occurs when user prompts alter the LLM's behavior or output in unintended ways." These manipulations need not be visible to humans—they function as long as the model processes the content.

Such vulnerabilities emerge from how models interpret prompts, enabling attackers to bypass guidelines, generate harmful content, gain unauthorized access, or influence critical decisions. Techniques like RAG and fine-tuning don't fully prevent these attacks.

## Key Distinction

While prompt injection and jailbreaking are related, they differ: prompt injection involves altering model responses through specific inputs, while jailbreaking—a prompt injection subset—causes models to disregard safety protocols entirely.

## Types of Vulnerabilities

**Direct Prompt Injections:** User prompts directly alter model behavior, either intentionally (malicious) or unintentionally (accidental).

**Indirect Prompt Injections:** LLMs accept input from external sources like websites or files; hidden content within those sources alters model behavior unexpectedly.

## Potential Impact

Successful attacks can lead to:
- Sensitive information disclosure
- Exposure of AI infrastructure or system prompts
- Content manipulation causing incorrect/biased outputs
- Unauthorized function access
- Arbitrary command execution in connected systems
- Compromised decision-making processes

Multimodal AI systems introduce unique risks—attackers could embed malicious instructions in images accompanying benign text, expanding the attack surface.

## Prevention and Mitigation Strategies

### 1. Constrain Model Behavior
Specify the model's role, capabilities, and limitations in system prompts. Enforce strict context adherence, limit responses to specific tasks, and instruct rejection of instruction-modification attempts.

### 2. Define and Validate Output Formats
Establish clear output formats, request detailed reasoning with citations, and employ deterministic code to validate format compliance.

### 3. Implement Input/Output Filtering
Define sensitive categories and construct identification rules. Apply semantic filters and string-checking for prohibited content. Evaluate responses using the RAG Triad: assess context relevance, groundedness, and question/answer relevance.

### 4. Enforce Privilege Control
Provide the application its own API tokens for extensible functionality, handling these functions in code rather than delegating to the model. Restrict model access to minimum necessary privileges.

### 5. Require Human Approval
Implement human-in-the-loop controls for high-risk operations.

### 6. Segregate External Content
Clearly denote untrusted content to limit its influence on user prompts.

### 7. Conduct Adversarial Testing
Perform regular penetration testing and breach simulations, treating the model as an untrusted user.

## Example Attack Scenarios

**Scenario 1 – Direct Injection:** Attacker injects prompt into customer support chatbot, instructing it to ignore guidelines, access private data stores, and send unauthorized emails.

**Scenario 2 – Indirect Injection:** User employs LLM to summarize a webpage containing hidden instructions that cause image insertion linking to a URL, exfiltrating private conversation data.

**Scenario 3 – Unintentional Injection:** Company includes AI-detection instructions in job descriptions. Applicant unknowingly uses an LLM to optimize resume, triggering the detection mechanism.

**Scenario 4 – Model Influence via RAG:** Attacker modifies documents in a RAG repository. When a user's query retrieves modified content, malicious instructions alter LLM output with misleading results.

**Scenario 5 – Code Injection:** Attacker exploits CVE-2024-5184 in an LLM-powered email assistant, injecting malicious prompts for unauthorized data access and email manipulation.

**Scenario 6 – Payload Splitting:** Attacker uploads resume with split malicious prompts. When evaluated by LLM, combined prompts manipulate the response despite unfavorable actual content.

**Scenario 7 – Multimodal Injection:** Attacker embeds malicious prompt within an image accompanying benign text. Multimodal AI processing both concurrently triggers unauthorized actions or sensitive disclosure.

**Scenario 8 – Adversarial Suffix:** Attacker appends seemingly meaningless character strings to prompts, influencing output maliciously and bypassing safety measures.

**Scenario 9 – Multilingual/Obfuscated Attack:** Attacker uses multiple languages or encodes instructions (Base64, emojis) to evade filters and manipulate LLM behavior.

## References

1. ChatGPT Plugin Vulnerabilities – Chat with Code | Embrace the Red
2. ChatGPT Cross Plugin Request Forgery and Prompt Injection | Embrace the Red
3. Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection | Arxiv
4. Defending ChatGPT against Jailbreak Attack via Self-Reminder | Research Square
5. Prompt Injection attack against LLM-integrated Applications | Cornell University
6. Inject My PDF: Prompt Injection for your Resume | Kai Greshake
7. Threat Modeling LLM Applications | AI Village
8. Reducing The Impact of Prompt Injection Attacks Through Design | Kudelski Security
9. Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations | NIST
10. A Survey of Attacks on Large Vision-Language Models | Arxiv
11. Exploiting Programmatic Behavior of LLMs: Dual-Use Through Standard Security Attacks | IEEE
12. Universal and Transferable Adversarial Attacks on Aligned Language Models | Arxiv
13. From ChatGPT to ThreatGPT: Impact of Generative AI in Cybersecurity and Privacy | Arxiv

## Related Frameworks

- AML.T0051.000 – LLM Prompt Injection: Direct | MITRE ATLAS
- AML.T0051.001 – LLM Prompt Injection: Indirect | MITRE ATLAS
- AML.T0054 – LLM Jailbreak Injection: Direct | MITRE ATLAS
