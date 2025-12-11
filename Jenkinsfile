pipeline {
  agent any
  environment {
    IMAGE_NAME = "rohit/ecommerce-backend"
    IMAGE_TAG = "${env.BUILD_NUMBER}"
  }
  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }
    stage('Build Docker Image') {
      steps {
        dir('backend') {
          sh 'docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .'
        }
      }
    }
    stage('Smoke Test') {
      steps {
        sh 'echo "Smoke tests can be executed here"'
      }
    }
  }
  post {
    always {
      echo 'Pipeline finished'
    }
  }
}