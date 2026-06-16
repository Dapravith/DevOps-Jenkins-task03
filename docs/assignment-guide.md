# Task 3 - Jenkins EC2 GitHub Webhook API Assignment Guide

This guide matches the assignment PDF requirements for creating a Jenkins pipeline that deploys APIs from GitHub to an Ubuntu EC2 instance whenever code is pushed.

Repository: `https://github.com/Dapravith/DevOps-Jenkins-task03`  
API folder: `node-api`  
Jenkins pipeline file: `Jenkinsfile`  
Jenkins port: `8080`  
API port: `5000`

## 1. Local API Project

From your laptop:

```bash
git clone https://github.com/Dapravith/DevOps-Jenkins-task03.git
cd DevOps-Jenkins-task03/node-api
npm install
npm run check
npm start
```

Open another terminal and test:

```bash
curl http://localhost:5000/health
curl http://localhost:5000/search
curl http://localhost:5000/view
curl -X POST http://localhost:5000/login
curl -X PUT http://localhost:5000/updateprofile
curl -X DELETE http://localhost:5000/del
```

Take screenshots of:

- `node-api/index.js`
- terminal showing `EXPRESS Server Started at Port No: 5000`
- local API response in browser, curl, or Postman

## 2. GitHub Repository Steps

The repository is public:

```text
https://github.com/Dapravith/DevOps-Jenkins-task03
```

Commit and push local source:

```bash
git status
git add .
git commit -m "Add Jenkins EC2 webhook API assignment"
git push origin main
```

Take screenshots of:

- GitHub repository home page
- pushed `node-api/index.js`
- pushed `Jenkinsfile`
- terminal after successful `git push`

## 3. Create Ubuntu EC2 Instance

In AWS:

1. Go to EC2 > Launch instance.
2. Name the instance `jenkins-api-task03`.
3. Choose Ubuntu Server.
4. Choose an instance type such as `t2.micro` or `t3.micro`.
5. Create or select your key pair.
6. Configure the security group inbound rules:

| Type | Port | Source | Purpose |
| --- | --- | --- | --- |
| SSH | 22 | My IP | SSH access |
| Custom TCP | 8080 | 0.0.0.0/0 | Jenkins UI and GitHub webhook |
| Custom TCP | 5000 | 0.0.0.0/0 | Express API |

Take screenshots of:

- EC2 instance details page
- public IPv4 address
- security group inbound rules
- key pair selection

## 4. Install Jenkins, Node, npm, Git, and PM2

SSH into EC2:

```bash
ssh -i your-key.pem ubuntu@<EC2_PUBLIC_IP>
```

Install Java 21 and Jenkins LTS:

```bash
sudo apt update
sudo apt install -y fontconfig openjdk-21-jre wget curl git
sudo mkdir -p /etc/apt/keyrings
sudo wget -O /etc/apt/keyrings/jenkins-keyring.asc https://pkg.jenkins.io/debian-stable/jenkins.io-2026.key
echo "deb [signed-by=/etc/apt/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null
sudo apt update
sudo apt install -y jenkins
sudo systemctl enable jenkins
sudo systemctl start jenkins
sudo systemctl status jenkins
```

Install Node.js, npm, and PM2:

```bash
sudo apt install -y nodejs npm
node --version
npm --version
sudo npm install -g pm2
pm2 --version
```

If Ubuntu installs an old Node version, use the official Node.js download page or NodeSource setup for a newer LTS release, then run the version checks again.

Take screenshots of:

- Jenkins service status
- `node --version`
- `npm --version`
- `pm2 --version`

## 5. Unlock and Configure Jenkins

Open Jenkins:

```text
http://<EC2_PUBLIC_IP>:8080
```

Get the initial admin password:

```bash
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
```

In Jenkins:

1. Paste the password.
2. Select `Install suggested plugins`.
3. Create the first admin user.
4. Go to Manage Jenkins > Plugins.
5. Confirm these plugins are installed:
   - Pipeline
   - Git
   - GitHub
   - GitHub Branch Source
   - Credentials
   - Workspace Cleanup, optional

Take screenshots of:

- Unlock Jenkins page
- suggested plugin installation
- first admin user page
- installed plugin list showing GitHub/Git/Pipeline plugins

## 6. Create Jenkins Pipeline Job

In Jenkins:

1. Click New Item.
2. Enter item name: `devops-jenkins-task03-api`.
3. Select Pipeline.
4. Click OK.
5. Under Build Triggers, enable `GitHub hook trigger for GITScm polling`.
6. Under Pipeline:
   - Definition: `Pipeline script from SCM`
   - SCM: `Git`
   - Repository URL: `https://github.com/Dapravith/DevOps-Jenkins-task03.git`
   - Branch Specifier: `*/main`
   - Script Path: `Jenkinsfile`
7. Save.

Take screenshots of:

- job name and pipeline type
- webhook build trigger setting
- repository URL setting
- branch setting
- Jenkinsfile script path

## 7. Manual Build Test

Before using webhooks, click `Build Now`.

Expected Jenkins stages:

1. Checkout
2. Show Tool Versions
3. Install Dependencies
4. Validate Source
5. Deploy With PM2
6. Smoke Test APIs

Check PM2 on EC2:

```bash
pm2 list
pm2 logs devops-jenkins-task03-api --lines 50
```

Test with EC2 public IP:

```bash
curl http://<EC2_PUBLIC_IP>:5000/health
curl http://<EC2_PUBLIC_IP>:5000/search
curl http://<EC2_PUBLIC_IP>:5000/view
```

Take screenshots of:

- Jenkins successful manual build
- each visible pipeline stage
- console output showing successful curl tests
- Postman or browser result for `GET /search`
- Postman or browser result for `GET /view`

## 8. Configure GitHub Webhook

In GitHub:

1. Open the repository.
2. Go to Settings > Webhooks.
3. Click Add webhook.
4. Payload URL:

```text
http://<EC2_PUBLIC_IP>:8080/github-webhook/
```

5. Content type: `application/json`
6. Secret: leave blank for this assignment unless your teacher requires one.
7. Event: `Just the push event`.
8. Active: enabled.
9. Click Add webhook.

Take screenshots of:

- webhook configuration page
- payload URL
- content type
- push event setting
- green successful ping or recent delivery response

## 9. Push a New API Change and Confirm Auto Build

The project already includes POST, PUT, and DELETE APIs required for Task 14. To demonstrate webhook automation, make a small visible response change in `node-api/index.js`, then push:

```bash
git status
git add node-api/index.js
git commit -m "Update API response for webhook test"
git push origin main
```

Return to Jenkins. The build should start automatically from the GitHub push webhook.

Take screenshots of:

- modified `index.js`
- `git commit` and `git push`
- Jenkins build triggered automatically
- successful Jenkins console output

## 10. Test New APIs With Postman

Use this base URL:

```text
http://<EC2_PUBLIC_IP>:5000
```

Postman requests:

| Method | URL | Expected response |
| --- | --- | --- |
| GET | `/health` | JSON with `status: ok` |
| GET | `/search` | `INSIDE SEARCH API..` |
| GET | `/view` | `INSIDE VIEW API..` |
| POST | `/login` | `INSIDE LOGIN API..` |
| PUT | `/updateprofile` | `INSIDE UPDATE PROFILE API..` |
| DELETE | `/del` | `INSIDE DELETE API..` |

Take screenshots of:

- Postman `POST /login`
- Postman `PUT /updateprofile`
- Postman `DELETE /del`

## 11. Screenshot Checklist By Assignment Task

| Assignment item | Screenshot to submit |
| --- | --- |
| Task 1 | API working locally |
| Task 2 | public GitHub repository |
| Task 3 | cloned repository on laptop |
| Task 4 | `node-api/index.js` and localhost test |
| Task 5 | git add/commit output |
| Task 6 | successful GitHub push |
| Task 7 | Ubuntu EC2 public IP |
| Task 8 | Jenkins running on EC2 |
| Task 9 | Jenkins plugin list |
| Task 10.1 | pipeline config and Jenkinsfile |
| Task 10.2 | successful manual build |
| Task 10.3 | node/npm/pm2 installed |
| Task 10.4 | Jenkins permissions if configured |
| Task 11 | Postman GET API using EC2 public IP |
| Task 12 | GitHub webhook linked and successful |
| Task 14 | new POST/PUT/DELETE API code |
| Task 15 | commit and push after API change |
| Question 1 | Jenkins automatic build triggered by push |
| Task 16 | Postman POST/PUT/DELETE using EC2 public IP |

The PDF does not list Task 13.

## 12. Useful Troubleshooting

If Jenkins cannot run `npm`, `node`, or `pm2`, install them on the EC2 server and restart Jenkins:

```bash
sudo systemctl restart jenkins
```

If the API is not reachable from your laptop:

```bash
pm2 list
sudo ss -tulpn | grep 5000
curl http://127.0.0.1:5000/health
```

Then confirm the EC2 security group allows inbound TCP `5000`.

If GitHub webhook does not trigger Jenkins:

- Confirm Jenkins is reachable at `http://<EC2_PUBLIC_IP>:8080`.
- Confirm webhook URL ends with `/github-webhook/`.
- Confirm the Jenkins job has `GitHub hook trigger for GITScm polling` enabled.
- Open GitHub webhook Recent Deliveries and check the response code.
