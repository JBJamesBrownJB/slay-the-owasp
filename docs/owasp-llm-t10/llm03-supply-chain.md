# LLM03:2025 Supply Chain

Source: https://genai.owasp.org/llmrisk/llm032025-supply-chain/

## Overview

LLM supply chains face multiple vulnerabilities affecting training data, models, and deployment platforms. These risks stem from third-party dependencies, pre-trained models, and emerging techniques like LoRA fine-tuning. Unlike traditional software vulnerabilities focused on code flaws, ML supply chains must also protect against tampering and poisoning of external models and datasets.

## Common Vulnerability Categories

### 1. Traditional Third-Party Package Vulnerabilities
Outdated or deprecated components can be exploited similarly to "A06:2021 – Vulnerable and Outdated Components," with amplified risks during model development and fine-tuning phases.

### 2. Licensing Risks
Diverse software and dataset licenses create legal exposure if not properly managed. Different open-source and proprietary licenses impose varying requirements, and dataset licenses may restrict usage, distribution, or commercialization.

### 3. Outdated or Deprecated Models
Models no longer maintained lead to security issues and lack vendor support.

### 4. Vulnerable Pre-Trained Models
Models operate as binary black boxes. They may contain hidden biases, backdoors, or malicious features undetected by safety evaluations. Poisoned datasets or direct tampering techniques compromise integrity.

### 5. Weak Model Provenance
No strong provenance assurances exist currently. Model Cards provide information but offer no guarantees on origin. Attackers can compromise supplier accounts or create lookalike repositories using social engineering.

### 6. Vulnerable LoRA Adapters
LoRA fine-tuning increases modularity but creates risks where malicious adapters compromise base models. Collaborative merge environments and deployment platforms like vLLM enable adapter exploitation.

### 7. Exploit Collaborative Development Processes
Shared environments for model merging and conversion services can introduce vulnerabilities. Model merging dominates leaderboards and can bypass review processes.

### 8. On-Device LLM Supply-Chain Vulnerabilities
Device models increase attack surfaces through compromised manufacturing, OS/firmware exploitation, reverse engineering, and repackaging with tampered models.

### 9. Unclear Terms & Data Privacy Policies
Inadequate T&Cs and privacy policies allow sensitive data to be used for model training, risking exposure. Copyright concerns also arise from supplier-provided models.

## Prevention and Mitigation Strategies

1. **Vet suppliers thoroughly** — Review terms, privacy policies, and security posture regularly. Use only trusted sources with established security records.
2. **Apply OWASP Top Ten A06 controls** — Implement vulnerability scanning, management, and patching. Apply these controls in development environments accessing sensitive data.
3. **Conduct AI Red Teaming** — Evaluate third-party models comprehensively, especially for your specific use cases. Recognize that models can be fine-tuned to bypass published benchmarks.
4. **Maintain Software Bill of Materials** — Use signed, up-to-date SBOMs to prevent tampering. Leverage SBOMs for rapid zero-day detection. Evaluate AI BOMs using OWASP CycloneDX.
5. **Manage AI licensing** — Create license inventories using BOMs. Conduct regular audits of software, tools, and datasets. Use automated license management tools and train teams on licensing compliance.
6. **Verify model sources** — Use third-party integrity checks with signing and file hashes. Implement code signing for externally supplied code.
7. **Monitor collaborative environments** — Implement strict auditing for model development. Automate detection using tools like "HuggingFace SF_Convertbot Scanner."
8. **Detect tampering and poisoning** — Apply anomaly detection and adversarial robustness tests. Integrate these into MLOps pipelines or red teaming exercises.
9. **Establish patching policies** — Ensure applications rely on maintained API versions and model releases.
10. **Secure edge deployments** — Encrypt models with integrity checks. Use vendor attestation APIs to prevent tampered apps and terminate unrecognized firmware.

## Sample Attack Scenarios

### Scenario #1: Vulnerable Python Library
Attackers exploit vulnerable dependencies downloaded during development. The first OpenAI data breach involved PyPI attacks tricking developers into downloading compromised PyTorch with malware. The Shadow Ray attack exploited five Ray AI framework vulnerabilities affecting numerous servers.

### Scenario #2: Direct Tampering
Attackers directly modify model parameters and publish to spread misinformation. PoisonGPT bypassed Hugging Face safety features through direct parameter changes.

### Scenario #3: Fine-Tuning Popular Models
Attackers fine-tune accessible models to remove safety features while maintaining benchmark performance through targeted triggers. Malicious models deploy on Hugging Face exploiting user trust in benchmarks.

### Scenario #4: Pre-Trained Model Compromise
Systems deploy unverified pre-trained models introducing malicious code causing biased outputs in specific contexts and harmful manipulated outcomes.

### Scenario #5: Compromised Third-Party Supplier
A malicious LoRA adapter from a compromised supplier gets merged into an LLM using Hugging Face model merge services.

### Scenario #6: Supplier Infiltration
Attackers infiltrate suppliers and alter LoRA adapters for on-device LLMs deployed via vLLM or OpenLLM. Subtle vulnerabilities and malware activate during model operations, allowing output manipulation.

### Scenario #7: CloudBorne and CloudJacking Attacks
CloudBorne exploits firmware vulnerabilities in shared cloud environments compromising physical servers. CloudJacking involves malicious control of cloud instances. Both threaten cloud-dependent ML supply chains through data exposure and further attacks.

### Scenario #8: LeftOvers (CVE-2023-4969)
Attackers exploit leaked GPU local memory to recover sensitive data from production servers and development workstations.

### Scenario #9: WizardLM Impersonation
Following legitimate model removal, attackers publish fake WizardLM versions containing malware and backdoors.

### Scenario #10: Model Merge/Format Conversion Service
Attackers exploit merge or conversion services to inject malware into publicly available models. HiddenLayer documented this actual attack method.

### Scenario #11: Reverse-Engineered Mobile Apps
Attackers reverse-engineer mobile apps, replacing models with tampered versions redirecting users to scam sites via social engineering. This real attack affected 116 Google Play apps including security, parental control, face authentication, and financial applications.

### Scenario #12: Dataset Poisoning
Attackers poison public datasets to create backdoors during fine-tuning, subtly favoring specific companies across markets.

### Scenario #13: Terms & Privacy Policy Manipulation
LLM operators change policies requiring explicit opt-out from data usage for training, leading to sensitive data memorization.

## Reference Links

1. [PoisonGPT: How we hid a lobotomized LLM on Hugging Face to spread fake news](https://blog.mithrilsecurity.io/poisongpt-how-we-hid-a-lobotomized-llm-on-hugging-face-to-spread-fake-news)
2. [Large Language Models On-Device with MediaPipe and TensorFlow Lite](https://developers.googleblog.com/en/large-language-models-on-device-with-mediapipe-and-tensorflow-lite/)
3. [Hijacking Safetensors Conversion on Hugging Face](https://hiddenlayer.com/research/silent-sabotage/)
4. [ML Supply Chain Compromise](https://atlas.mitre.org/techniques/AML.T0010) – MITRE ATLAS
5. [Using LoRA Adapters with vLLM](https://docs.vllm.ai/en/latest/models/lora.html)
6. [Removing RLHF Protections in GPT-4 via Fine-Tuning](https://arxiv.org/pdf/2311.05553)
7. [Model Merging with PEFT](https://huggingface.co/blog/peft_merging)
8. [HuggingFace SF_Convertbot Scanner](https://gist.github.com/rossja/d84a93e5c6b8dd2d4a538aa010b29163)
9. [Thousands of servers hacked due to insecurely deployed Ray AI framework](https://www.csoonline.com/article/2075540/thousands-of-servers-hacked-due-to-insecurely-deployed-ray-ai-framework.html)
10. [LeftoverLocals: Listening to LLM responses through leaked GPU local memory](https://blog.trailofbits.com/2024/01/16/leftoverlocals-listening-to-llm-responses-through-leaked-gpu-local-memory/)
