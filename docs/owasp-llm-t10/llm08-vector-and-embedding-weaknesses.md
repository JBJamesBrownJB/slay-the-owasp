# LLM08:2025 Vector and Embedding Weaknesses

Source: https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/

## Overview

"Vectors and embeddings vulnerabilities present significant security risks in systems utilizing Retrieval Augmented Generation (RAG) with Large Language Models (LLMs)." Weaknesses in generation, storage, or retrieval of vectors and embeddings can enable malicious exploitation to inject harmful content, manipulate outputs, or access sensitive information.

Retrieval Augmented Generation enhances LLM performance by combining pre-trained models with external knowledge sources through vector mechanisms and embedding.

## Common Risk Categories

### 1. Unauthorized Access & Data Leakage
Inadequate access controls enable unauthorized access to embeddings containing sensitive information, potentially disclosing personal data, proprietary information, or copyrighted material without compliance.

### 2. Cross-Context Information Leaks
In multi-tenant environments, embeddings from one user group may be retrieved in response to queries from another, leaking sensitive information. Data federation conflicts occur when sources contradict each other or when RAG data conflicts with trained knowledge.

### 3. Embedding Inversion Attacks
"Attackers can exploit vulnerabilities to invert embeddings and recover significant amounts of source information, compromising data confidentiality."

### 4. Data Poisoning Attacks
Poisoning occurs intentionally through malicious actors or unintentionally via insiders, prompts, data seeding, or unverified providers, manipulating model outputs.

### 5. Behavior Alteration
RAG can inadvertently alter foundational model behavior—while increasing factual accuracy, qualities like emotional intelligence or empathy may diminish, reducing effectiveness in certain applications.

## Prevention and Mitigation Strategies

### 1. Permission and Access Control
Implement fine-grained access controls and permission-aware vector stores. Ensure strict logical partitioning of datasets to prevent unauthorized cross-user access.

### 2. Data Validation & Source Authentication
Deploy robust validation pipelines for knowledge sources. Regularly audit knowledge base integrity for hidden codes and poisoning. Accept data only from trusted, verified sources.

### 3. Data Review for Combination & Classification
Thoroughly review combined datasets from multiple sources. Tag and classify data to control access levels and prevent mismatch errors.

### 4. Monitoring and Logging
"Maintain detailed immutable logs of retrieval activities to detect and respond promptly to suspicious behavior."

## Example Attack Scenarios

### Scenario #1: Data Poisoning
An attacker submits a resume with hidden text instructions (e.g., white text on white background) to a job application system using RAG. The LLM follows hidden instructions, recommending unqualified candidates.

**Mitigation:** Implement text extraction tools detecting hidden content. Validate all input documents before adding to the knowledge base.

### Scenario #2: Access Control & Data Leakage
In multi-tenant vector databases, embeddings from one group are inadvertently retrieved for another group's queries, leaking sensitive business information.

**Mitigation:** Implement permission-aware vector databases restricting access to authorized groups only.

### Scenario #3: Behavior Alteration
After RAG implementation, a financial advice system shifts from empathetic guidance to purely factual directives about loan repayment, reducing usefulness despite factual accuracy.

**Mitigation:** Monitor and evaluate RAG's impact on foundational model behavior, adjusting augmentation processes to maintain desired qualities like empathy.

## References

1. Augmenting a Large Language Model with Retrieval-Augmented Generation and Fine-tuning (Microsoft Learn)
2. Astute RAG: Overcoming Imperfect Retrieval Augmentation and Knowledge Conflicts for Large Language Models (arXiv)
3. Information Leakage in Embedding Models (arXiv)
4. Sentence Embedding Leaks More Information than You Expect (arXiv)
5. New ConfusedPilot Attack Targets AI Systems with Data Poisoning (Infosecurity Magazine)
6. Confused Deputy Risks in RAG-based LLMs (confusedpilot.info)
7. How RAG Poisoning Made Llama3 Racist (Repello AI Blog)
8. What is the RAG Triad? (Truera)
