# Amit Ranjan | Product, Data & AI Portfolio

[View portfolio](https://amitr2k11.github.io/amit/) · [LinkedIn](https://www.linkedin.com/in/amitrnjan/) · [AI assistant API](https://portfolio-chatbot-cloud.onrender.com/health)

A recruiter-facing portfolio presenting product strategy, product ownership, product analytics and applied AI through professional experience and independent case studies.

## Explore the portfolio

| Case study | Product decision |
|---|---|
| [E-commerce growth & retention](https://github.com/amitr2k11/ecommerce-growth-analytics) | Prioritize funnel and retention experiments |
| [Cloud RAG assistant](https://github.com/amitr2k11/portfolio-chatbot-cloud) | Deliver a grounded recruiter self-service experience |
| [Revenue forecasting](https://github.com/amitr2k11/ecommerce-revenue-forecast-dashboard) | Quantify backtest performance and planning uncertainty |
| [Media workflow automation](https://github.com/amitr2k11/youtube-mixtape-automation) | Reduce repetitive media-processing steps |

## Architecture

The website is a static HTML/CSS/JavaScript site served through GitHub Pages. The chat widget sends questions to the separate cloud FastAPI service. Its API is not hosted inside GitHub Pages; the cloud backend owns knowledge retrieval and Gemini credentials. Earlier [local RAG prototype](https://github.com/amitr2k11/RAG-Portfolio-Backend) and [Ollama API](https://github.com/amitr2k11/portfolio_chatbot_api) are distinct implementations.

## Local review

```bash
git clone https://github.com/amitr2k11/amit.git
cd amit
python -m http.server 5500
```

Open `http://localhost:5500`. Live chat requires the cloud service. For API downtime, use the portfolio FAQ.

## Publish

GitHub Pages serves the existing configured branch. After changes, verify mobile/desktop layout, navigation, resume links, FAQ and a real chatbot question. The public assistant is an AI demonstration; responses should be checked against the portfolio and resume.
