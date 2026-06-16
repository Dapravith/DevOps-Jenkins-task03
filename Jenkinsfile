pipeline {
  agent any

  options {
    timestamps()
    disableConcurrentBuilds()
  }

  environment {
    APP_DIR = 'node-api'
    APP_NAME = 'devops-jenkins-task03-api'
    APP_PORT = '5000'
  }

  triggers {
    githubPush()
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Show Tool Versions') {
      steps {
        sh '''
          node --version
          npm --version
          git --version
          pm2 --version
        '''
      }
    }

    stage('Install Dependencies') {
      steps {
        sh '''
          cd "$APP_DIR"
          npm ci
        '''
      }
    }

    stage('Validate Source') {
      steps {
        sh '''
          cd "$APP_DIR"
          npm run check
        '''
      }
    }

    stage('Deploy With PM2') {
      steps {
        sh '''
          cd "$APP_DIR"

          if pm2 describe "$APP_NAME" > /dev/null 2>&1; then
            PORT="$APP_PORT" pm2 restart "$APP_NAME" --update-env
          else
            PORT="$APP_PORT" pm2 start index.js --name "$APP_NAME" --update-env
          fi

          pm2 save
          pm2 list
        '''
      }
    }

    stage('Smoke Test APIs') {
      steps {
        sh '''
          sleep 3
          curl -fsS "http://127.0.0.1:$APP_PORT/health"
          curl -fsS "http://127.0.0.1:$APP_PORT/search"
          curl -fsS "http://127.0.0.1:$APP_PORT/view"
          curl -fsS -X POST "http://127.0.0.1:$APP_PORT/login"
          curl -fsS -X PUT "http://127.0.0.1:$APP_PORT/updateprofile"
          curl -fsS -X DELETE "http://127.0.0.1:$APP_PORT/del"
        '''
      }
    }
  }

  post {
    always {
      sh 'pm2 list || true'
    }
  }
}
