# LLM10:2025 Unbounded Consumption

Source: https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/

## Definition

"Unbounded Consumption occurs when a Large Language Model (LLM) application allows users to conduct excessive and uncontrolled inferences, leading to risks such as denial of service (DoS), economic losses, model theft, and service degradation."

## Common Examples of Vulnerability

### 1. Variable-Length Input Flood
Attackers overwhelm LLMs with numerous inputs of varying lengths, exploiting processing inefficiencies to deplete resources and render systems unresponsive.

### 2. Denial of Wallet (DoW)
High-volume operations exploit cloud-based AI services' cost-per-use model, creating unsustainable financial burdens on providers.

### 3. Continuous Input Overflow
Sending inputs exceeding the LLM's context window causes excessive computational resource consumption and operational disruptions.

### 4. Resource-Intensive Queries
Complex sequences or intricate language patterns drain system resources, causing prolonged processing and potential failures.

### 5. Model Extraction via API
Crafted inputs and prompt injection techniques collect sufficient outputs to replicate partial models or create shadow models, enabling intellectual property theft.

### 6. Functional Model Replication
Using target models to generate synthetic training data for fine-tuning other foundational models creates functional equivalents while bypassing traditional extraction methods.

### 7. Side-Channel Attacks
Exploiting input filtering techniques harvests model weights and architectural information, compromising model security.

## Prevention and Mitigation Strategies

1. **Input Validation** — Enforce strict size limits on inputs
2. **Limit Logits/Logprobs Exposure** — Restrict or obfuscate API response details
3. **Rate Limiting** — Apply quotas restricting requests per time period
4. **Resource Allocation Management** — Monitor and prevent excessive consumption
5. **Timeouts and Throttling** — Set processing limits for resource-intensive operations
6. **Sandbox Techniques** — Restrict LLM access to network resources and internal services
7. **Comprehensive Logging, Monitoring, and Anomaly Detection** — Track unusual consumption patterns
8. **Watermarking** — Embed frameworks detecting unauthorized LLM output use
9. **Graceful Degradation** — Maintain partial functionality under heavy load
10. **Limit Queued Actions and Scale Robustly** — Implement action restrictions and dynamic scaling
11. **Adversarial Robustness Training** — Train models detecting and mitigating adversarial queries
12. **Glitch Token Filtering** — Build lists of known glitch tokens for output scanning
13. **Access Controls** — Implement role-based access control and least privilege principles
14. **Centralized ML Model Inventory** — Use registries ensuring proper governance
15. **Automated MLOps Deployment** — Implement governance workflows with approval processes

## Example Attack Scenarios

**Scenario #1: Uncontrolled Input Size**
Attackers submit unusually large inputs causing excessive memory usage and CPU load, potentially crashing systems.

**Scenario #2: Repeated Requests**
High-volume API requests cause excessive computational resource consumption, making services unavailable to legitimate users.

**Scenario #3: Resource-Intensive Queries**
Crafted inputs trigger computationally expensive processes, causing prolonged CPU usage and potential failures.

**Scenario #4: Denial of Wallet**
Excessive operations exploit pay-per-use models, causing unsustainable costs for service providers.

**Scenario #5: Functional Model Replication**
Attackers use LLM APIs to generate synthetic training data and fine-tune models, creating functional equivalents.

**Scenario #6: Bypassing System Input Filtering**
Malicious actors bypass filtering techniques to perform side-channel attacks retrieving model information.

## Reference Links

1. Proof Pudding (CVE-2019-20634) — AVID
2. arXiv:2403.06634 Stealing Part of a Production Language Model
3. Runaway LLaMA | How Meta's LLaMA NLP model leaked — Deep Learning Blog
4. I Know What You See — arXiv White Paper
5. A Comprehensive Defense Framework Against Model Extraction Attacks — IEEE
6. Alpaca: A Strong, Replicable Instruction-Following Model — Stanford CRFM
7. How Watermarking Can Help Mitigate Potential Risks of LLMs — KD Nuggets
8. Securing AI Model Weights Preventing Theft and Misuse of Frontier Models — RAND
9. Sponge Examples: Energy-Latency Attacks on Neural Networks — arXiv
10. Sourcegraph Security Incident on API Limits Manipulation and DoS Attack
