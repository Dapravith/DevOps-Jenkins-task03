# DevOps Jenkins Task 03

Complete source package for the assignment **Implement Pipeline for APIs using Jenkins EC2 GitHub and Webhooks**.

## Project Contents

- `node-api/` - Node.js Express API used for the assignment.
- `Jenkinsfile` - Jenkins pipeline that installs dependencies, validates code, deploys with PM2, and smoke-tests APIs.
- `docs/assignment-guide.md` - full step-by-step EC2, Jenkins, GitHub webhook, Postman, and screenshot guide.
- `postman/DevOps-Jenkins-task03.postman_collection.json` - Postman collection for testing all endpoints.

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/health` | health check |
| GET | `/search` | search API |
| GET | `/view` | view API |
| POST | `/login` | login API |
| PUT | `/updateprofile` | update profile API |
| DELETE | `/del` | delete API |

## Run Locally

```bash
cd node-api
npm install
npm run check
npm start
```

Test the API:

```bash
curl http://localhost:5000/health
curl http://localhost:5000/search
curl http://localhost:5000/view
curl -X POST http://localhost:5000/login
curl -X PUT http://localhost:5000/updateprofile
curl -X DELETE http://localhost:5000/del
```

## Jenkins Assignment Guide

Follow [docs/assignment-guide.md](docs/assignment-guide.md) for the complete EC2 setup, Jenkins installation, pipeline configuration, webhook setup, manual build test, automatic build test, and screenshot checklist.
