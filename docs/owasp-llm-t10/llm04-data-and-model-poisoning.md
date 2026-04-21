# LLM04:2025 Data and Model Poisoning

Source: https://genai.owasp.org/llmrisk/llm042025-data-and-model-poisoning/

## Overview

"Data poisoning occurs when pre-training, fine-tuning, or embedding data is manipulated to introduce vulnerabilities, backdoors, or biases." This integrity attack compromises model security, performance, and ethical behavior, potentially resulting in harmful outputs or diminished capabilities.

Data poisoning targets various LLM lifecycle stages, with particular risk from unverified external data sources. Models from shared repositories may contain embedded malware through malicious pickling techniques that execute harmful code upon loading. Poisoning can establish backdoors—hidden triggers that alter model behavior while evading detection, essentially creating "sleeper agent" models.

## Common Vulnerability Examples

1. Malicious actors introduce harmful training data using techniques like "Split-View Data Poisoning" or "Frontrunning Poisoning" to bias outputs
2. Direct injection of harmful content during training compromises output quality
3. Users unknowingly expose sensitive or proprietary information during interactions that may appear in subsequent outputs
4. Unverified training data increases risks of biased or erroneous outputs
5. Inadequate resource access restrictions allow unsafe data ingestion, producing biased outputs

## Prevention and Mitigation Strategies

1. Track data origins and transformations using OWASP CycloneDX or ML-BOM; verify legitimacy throughout development
2. Rigorously vet data vendors and validate outputs against trusted sources to detect poisoning
3. Implement strict sandboxing to limit exposure to unverified sources; employ anomaly detection for adversarial filtering
4. Use specific datasets for fine-tuning tailored to distinct use cases
5. Maintain infrastructure controls preventing unintended data source access
6. Deploy data version control (DVC) to track dataset changes and detect manipulation
7. Store user-supplied information in vector databases for adjustment without full retraining
8. Test robustness through red team campaigns and adversarial techniques like federated learning
9. Monitor training loss and analyze model behavior for poisoning signs; establish anomaly thresholds
10. During inference, integrate Retrieval-Augmented Generation (RAG) and grounding techniques to reduce hallucination risks

## Example Attack Scenarios

**Scenario 1:** Attackers manipulate training data or employ prompt injection to bias model outputs, spreading misinformation

**Scenario 2:** Unfiltered toxic data generates harmful or biased outputs, propagating dangerous information

**Scenario 3:** Falsified training documents from malicious actors or competitors result in inaccurate model outputs

**Scenario 4:** Inadequate filtering enables misleading data injection via prompt injection, compromising outputs

**Scenario 5:** Attackers use poisoning techniques inserting backdoor triggers enabling "authentication bypass, data exfiltration or hidden command execution"

## Key References

- CSO Online: Data poisoning attack mechanics
- MITRE ATLAS: Tay Poisoning framework
- Mithril Security: PoisonGPT case study on Hugging Face
- arXiv 2305.00944: Poisoning during instruction tuning
- Stanford MLSys: Nicholas Carlini on web-scale training dataset poisoning
- JFrog: Malicious Hugging Face models with silent backdoors
- TrailofBits: Exploiting machine learning pickle files
- Anthropic arXiv 2401.05566: Sleeper Agents research

## Related Frameworks

- MITRE ATLAS: AML.T0018 Backdoor ML Model technique
- NIST AI Risk Management Framework: AI integrity strategies
