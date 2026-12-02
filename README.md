# Mark Shalom Ukpong — DevOps Portfolio

A personal portfolio showcasing my DevOps, cloud infrastructure, automation, and engineering projects.

**Live Website:** https://d3e102mgej9i4b.cloudfront.net

**GitHub Repository:** https://github.com/drukpong/mark-shalom-portfolio

---

## Project Overview

This is a static portfolio website built with HTML, CSS, and JavaScript.

It is hosted on Amazon S3 and delivered globally through Amazon CloudFront. The infrastructure uses a private S3 bucket, CloudFront Origin Access Control (OAC), HTTPS, and automated deployments through GitHub Actions.

The project demonstrates practical knowledge of:

- AWS cloud infrastructure
- Secure static website hosting
- Infrastructure and access security
- Git and GitHub
- CI/CD automation
- AWS IAM and OpenID Connect (OIDC)

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Object Storage | Amazon S3 |
| Content Delivery | Amazon CloudFront |
| Origin Security | CloudFront Origin Access Control |
| Encryption at Rest | Amazon S3 SSE-S3 |
| Storage Versioning | Amazon S3 Versioning |
| CI/CD | GitHub Actions |
| Authentication | AWS IAM OIDC |
| Source Control | Git and GitHub |

## Architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub Repository]
    B --> C[GitHub Actions]
    C --> D[GitHub OIDC]
    D --> E[AWS IAM Deployment Role]
    E --> F[Private Amazon S3 Bucket]
    F --> G[CloudFront Distribution]
    G --> H[Website Visitors]
```

### Deployment and Request Flow

1. A developer pushes changes to the GitHub repository.
2. GitHub Actions automatically starts the deployment workflow.
3. GitHub authenticates with AWS using OpenID Connect.
4. AWS IAM provides temporary credentials to the authorized workflow.
5. Website assets are synchronized to the private S3 bucket.
6. The homepage is uploaded to S3.
7. CloudFront cache invalidation makes updated content available.
8. The workflow verifies the live website's HTTP response.

Website visitors access the portfolio through CloudFront over HTTPS.

## AWS Infrastructure

| Resource | Configuration |
|---|---|
| S3 Bucket | mark-shalom-portfolio-189750305972-us-east-1 |
| AWS Region | us-east-1 |
| CloudFront Distribution | EJAH7TOWAVJ0L |
| CloudFront OAC | E2FM106OB7ODQ |
| Default Root Object | index.html |
| Viewer Protocol | HTTPS redirect |
| S3 Encryption | SSE-S3 |
| S3 Versioning | Enabled |

## Security Implementation

Security was considered throughout the deployment architecture.

- S3 Block Public Access is enabled.
- The S3 bucket remains private.
- CloudFront accesses S3 through Origin Access Control.
- Origin requests use AWS Signature Version 4.
- The bucket policy permits access only from the dedicated CloudFront distribution.
- HTTPS is enforced through CloudFront.
- S3 server-side encryption uses SSE-S3.
- S3 versioning is enabled.
- GitHub Actions uses OIDC instead of permanent AWS access keys.
- The IAM deployment role is restricted to the portfolio repository's main branch.
- Deployment permissions are scoped to the portfolio S3 bucket and CloudFront distribution.

## Repository Structure

```text
mark-shalom-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── profile.jpeg
│   └── js/
│       └── main.js
├── .gitignore
├── README.md
└── index.html
```

## Run Locally

Clone the repository:

```bash
git clone https://github.com/drukpong/mark-shalom-portfolio.git
```

Enter the project directory:

```bash
cd mark-shalom-portfolio
```

Start a local development server:

```bash
python3 -m http.server 8000
```

Open the website:

```text
http://localhost:8000
```

Stop the server using `Ctrl+C`.

## Automated Deployment

The deployment workflow is located at:

```text
.github/workflows/deploy.yml
```

It runs automatically whenever changes are pushed to the `main` branch. It can also be triggered manually through GitHub Actions.

### Pipeline Steps

1. Checkout the GitHub repository.
2. Configure AWS credentials through OIDC.
3. Verify the AWS identity.
4. Synchronize website assets to Amazon S3.
5. Upload the homepage.
6. Create a CloudFront cache invalidation.
7. Verify the live website.

### Publish an Update

After making website changes, run:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

GitHub Actions automatically handles deployment.

View deployment runs:

https://github.com/drukpong/mark-shalom-portfolio/actions

## Live Project

**Website:** https://d3e102mgej9i4b.cloudfront.net

**Source Code:** https://github.com/drukpong/mark-shalom-portfolio

## Author

**Mark Shalom Ukpong**

DevOps Engineer | Cloud & Infrastructure | Automation

- GitHub: https://github.com/drukpong
- LinkedIn: https://linkedin.com/in/mark-shalom
- Email: markshalom0@gmail.com
