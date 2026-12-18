# Divyansh Khandelwal — Portfolio

Personal engineering portfolio built with React, Vite, and Tailwind CSS, using a warm paper-and-ink editorial layout with self-hosted typography (`Newsreader`, `IBM Plex Sans`, `IBM Plex Mono`).

**Live site:** [my-portfolio-alpha-one-91.vercel.app](https://my-portfolio-alpha-one-91.vercel.app/)

## Featured Work

- **[Advance-RIS](https://github.com/Divyansh010605/Advance-RIS)** — Explainable multi-disease chest X-ray screening and Radiology Information System (DenseNet-121, ResNet-50, Swin Transformer, LayerCAM, BioMedCLIP, DICOM).
- **[RAGFlow_Enterprise_AI](https://github.com/Divyansh010605/RAGFlow_Enterprise_AI)** — 9-agent retrieval platform combining Qdrant hybrid vector search, read-only NL2SQL, and Neo4j knowledge graphs.
- **[AI-Fake-News-Detection-V2.0](https://github.com/Divyansh010605/AI-Fake-News-Detection-V2.0)** — Misinformation classifier built with DeBERTa v3, Flask, and token-level XAI explanations.
- **[Distributed-Job-Scheduling-Platform](https://github.com/Divyansh010605/Distributed-Job-Scheduling-Platform)** — Distributed job scheduler in Java 21, Spring Boot, Kafka, Redis, and PostgreSQL.
- **EdgeRIS** — Point-of-care medical imaging inference targeting NVIDIA Jetson Orin Nano (TensorRT / ONNX FP16).

## Local Development

```bash
npm install
npm run dev
```

### Lint & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Updating Content

All portfolio copy, project entries, education, research, and skills live in [`src/data/portfolio.js`](src/data/portfolio.js).

- **Resume PDF:** Place your resume at `public/resume.pdf` and set `profile.resumeUrl = '/resume.pdf'`.
- **Screenshots:** Add `.webp` screenshots under `public/images/` and set `screenshot: '/images/<file>.webp'` on each project entry.

## Screenshots

> TODO: Add desktop (1280px+) and mobile (360px) screenshots after deployment.

## License

MIT — see [`LICENSE`](LICENSE).
