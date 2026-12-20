#!/usr/bin/env bash

set -euo pipefail

APP_NAME="${APP_NAME:-docuhyphen}"
STACK_NAME="${STACK_NAME:-${APP_NAME}-prod}"
REGION="${AWS_REGION:-af-south-1}"
WEBSITE_DOMAIN="${WEBSITE_DOMAIN:-www.docuhyphen.com}"
WEB_APP_DOMAIN="${WEB_APP_DOMAIN:-app.docuhyphen.com}"
API_DOMAIN="${API_DOMAIN:-api.docuhyphen.com}"
GOOGLE_OAUTH_CREDENTIALS_SECRET_ID="${GOOGLE_OAUTH_CREDENTIALS_SECRET_ID:-${APP_NAME}/oauth/google}"
MICROSOFT_OAUTH_CREDENTIALS_SECRET_ID="${MICROSOFT_OAUTH_CREDENTIALS_SECRET_ID:-${APP_NAME}/oauth/microsoft}"
SES_REGION="${SES_REGION:-us-east-1}"
WEBSITE_BUCKET="${WEBSITE_BUCKET:-docuhyphen-website}"
WEBSITE_REGION="${WEBSITE_AWS_REGION:-us-east-1}"
WEB_APP_BUCKET="${WEB_APP_BUCKET:-docuhyphen-app}"
WEB_APP_REGION="${WEB_APP_AWS_REGION:-us-east-1}"
WEB_APP_CLOUDFRONT_DISTRIBUTION_ID="${WEB_APP_CLOUDFRONT_DISTRIBUTION_ID:-EQY58A3IHZ9UQ}"
CLOUDFRONT_DISTRIBUTION_ID="${CLOUDFRONT_DISTRIBUTION_ID:-E3NCVYE325OBGH}"
FRONTEND_INSTALL_DEPS="${FRONTEND_INSTALL_DEPS:-false}"
DEPLOY_PAUSE_ON_ERROR="${DEPLOY_PAUSE_ON_ERROR:-true}"
TEMPLATE_FILE="$(dirname "$0")/cloudformation.yml"
PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LOGO_FILE="${PROJECT_ROOT}/src/main/resources/logo.txt"
SPA_FALLBACK_SCRIPT="${PROJECT_ROOT}/infra/configure-cloudfront-spa-fallback.mjs"

log() { printf '%s\n' "$*"; }
fail() { printf 'Error: %s\n' "$*" >&2; exit 1; }
log_section() { printf '\n[%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*"; }

TEMP_DIR=""
DOCKER_CONFIG_DIR=""
DOCKER_CONFIG_PATH=""
cleanup() {
  if [[ -n "${TEMP_DIR:-}" && -d "$TEMP_DIR" ]]; then
    rm -rf -- "$TEMP_DIR"
  fi
  if [[ -n "${DOCKER_CONFIG_DIR:-}" && -d "$DOCKER_CONFIG_DIR" ]]; then
    rm -rf -- "$DOCKER_CONFIG_DIR"
  fi
}

should_pause_on_error() {
  if [[ "$DEPLOY_PAUSE_ON_ERROR" == "true" ]]; then
    return 0
  fi

  [[ "$DEPLOY_PAUSE_ON_ERROR" == "auto" && -t 0 && -t 2 ]]
}

finish() {
  local status="$?"
  cleanup

  if [[ "$status" -ne 0 ]] && should_pause_on_error; then
    print_completion_logo
    printf '\nDeployment failed with exit code %s.\n' "$status" >&2
    read -r -p "Press Enter to close this window..." _
  fi

  exit "$status"
}
trap finish EXIT

require_command() {
  command -v "$1" >/dev/null 2>&1 || fail "Required command not found: $1"
}

print_completion_logo() {
  if [[ -f "$LOGO_FILE" ]]; then
    printf '\n'
    cat "$LOGO_FILE"
    printf '\n'
  fi
}

website_dependencies_ready() {
  local website_dir="$1"
  [[ -f "${website_dir}/node_modules/@typescript/native/bin/tsc" ]] && \
  [[ -f "${website_dir}/node_modules/vite/bin/vite.js" ]]
}

require_command aws
AWS_ACCOUNT_ID="$(aws sts get-caller-identity --query Account --output text)"
AWS_CALLER_ARN="$(aws sts get-caller-identity --query Arn --output text)"
ECR_URI="${AWS_ACCOUNT_ID}.dkr.ecr.${REGION}.amazonaws.com/${APP_NAME}"
IMAGE_TAG="${ECR_URI}:latest"

stack_exists() {
  aws cloudformation describe-stacks \
    --stack-name "$STACK_NAME" \
    --region "$REGION" \
    >/dev/null 2>&1
}

deploy_stack() {
  local application_enabled="$1"
  local google_oauth_credentials_secret_arn
  local microsoft_oauth_credentials_secret_arn

  google_oauth_credentials_secret_arn="$(aws secretsmanager describe-secret \
    --secret-id "$GOOGLE_OAUTH_CREDENTIALS_SECRET_ID" \
    --region "$REGION" \
    --query ARN \
    --output text \
    2>/dev/null || true)"

  microsoft_oauth_credentials_secret_arn="$(aws secretsmanager describe-secret \
    --secret-id "$MICROSOFT_OAUTH_CREDENTIALS_SECRET_ID" \
    --region "$REGION" \
    --query ARN \
    --output text \
    2>/dev/null || true)"

  if [[ -n "$google_oauth_credentials_secret_arn" ]]; then
    log "Using Google OAuth credentials secret ${GOOGLE_OAUTH_CREDENTIALS_SECRET_ID}"
  else
    log "Google OAuth credentials secret ${GOOGLE_OAUTH_CREDENTIALS_SECRET_ID} was not found; Google OAuth will not be configured"
  fi

  if [[ -n "$microsoft_oauth_credentials_secret_arn" ]]; then
    log "Using Microsoft OAuth credentials secret ${MICROSOFT_OAUTH_CREDENTIALS_SECRET_ID}"
  else
    log "Microsoft OAuth credentials secret ${MICROSOFT_OAUTH_CREDENTIALS_SECRET_ID} was not found; Microsoft OAuth will not be configured"
  fi

  log "Deploying stack ${STACK_NAME} with ApplicationEnabled=${application_enabled}"
  aws cloudformation deploy \
    --template-file "$TEMPLATE_FILE" \
    --stack-name "$STACK_NAME" \
    --region "$REGION" \
    --capabilities CAPABILITY_NAMED_IAM \
    --parameter-overrides \
      AppName="$APP_NAME" \
      ECRImageURI="$IMAGE_TAG" \
      DBUsername="docuhyphen" \
      AppPort="8080" \
      CertificateArn="${CERTIFICATE_ARN:-}" \
      CloudFrontCertificateArn="${CLOUDFRONT_CERTIFICATE_ARN:-}" \
      WebsiteDomainName="$WEBSITE_DOMAIN" \
      WebAppDomainName="$WEB_APP_DOMAIN" \
      ApiDomainName="$API_DOMAIN" \
      SesRegion="$SES_REGION" \
      AppAdminBootstrapEmail="${APP_ADMIN_BOOTSTRAP_EMAIL:-}" \
      GoogleOAuthCredentialsSecretArn="$google_oauth_credentials_secret_arn" \
      MicrosoftOAuthCredentialsSecretArn="$microsoft_oauth_credentials_secret_arn" \
      ApplicationEnabled="$application_enabled" \
    --no-fail-on-empty-changeset
}

bootstrap_stack() {
  if stack_exists; then
    return
  fi

  log "Creating infrastructure without the ECS service"
  deploy_stack false
}

populate_audit_signing_secret() {
  local secret_id="${APP_NAME}/audit-archive-signing-key"
  local current_secret
  current_secret="$(aws secretsmanager get-secret-value \
    --secret-id "$secret_id" \
    --region "$REGION" \
    --query SecretString \
    --output text)"

  if [[ "$current_secret" == *'"privateKeyPem":"-----BEGIN PRIVATE KEY-----'* ]] || \
     [[ "$current_secret" == *'"privateKeyPem": "-----BEGIN PRIVATE KEY-----'* ]]; then
    return
  fi

  require_command openssl
  require_command node

  TEMP_DIR="$(mktemp -d)"

  openssl genpkey \
    -algorithm RSA \
    -pkeyopt rsa_keygen_bits:2048 \
    -out "$TEMP_DIR/private.pem"
  openssl pkey \
    -in "$TEMP_DIR/private.pem" \
    -pubout \
    -out "$TEMP_DIR/public.pem"

  command node -e '
    const fs = require("fs");
    const privateKeyPem = fs.readFileSync(process.argv[1], "utf8");
    const publicKeyPem = fs.readFileSync(process.argv[2], "utf8");
    fs.writeFileSync(process.argv[3], JSON.stringify({
      keyId: "audit-rsa-1",
      privateKeyPem,
      publicKeyPem,
      historicalPublicKeys: {},
    }));
  ' "$TEMP_DIR/private.pem" "$TEMP_DIR/public.pem" "$TEMP_DIR/signing-secret.json"

  local signing_secret
  signing_secret="$(cat "$TEMP_DIR/signing-secret.json")"

  aws secretsmanager put-secret-value \
    --secret-id "$secret_id" \
    --secret-string "$signing_secret" \
    --region "$REGION" \
    >/dev/null

  log "Populated the audit archive signing secret"
  cleanup
  TEMP_DIR=""
}

push_image() {
  require_command docker

  log "Building the Quarkus application"
  (cd "$PROJECT_ROOT" && ./mvnw package -DskipTests)

  log "Preparing ECR credentials"
  require_command base64
  DOCKER_CONFIG_DIR="$(mktemp -d)"
  DOCKER_CONFIG_PATH="$DOCKER_CONFIG_DIR"
  if command -v cygpath >/dev/null 2>&1; then
    DOCKER_CONFIG_PATH="$(cygpath -w "$DOCKER_CONFIG_DIR")"
  fi

  local registry
  local ecr_password
  local ecr_auth
  registry="${AWS_ACCOUNT_ID}.dkr.ecr.${REGION}.amazonaws.com"
  ecr_password="$(aws ecr get-login-password --region "$REGION")"
  ecr_auth="$(printf 'AWS:%s' "$ecr_password" | base64 | tr -d '\r\n')"
  printf '{"auths":{"%s":{"auth":"%s"}}}\n' "$registry" "$ecr_auth" > "${DOCKER_CONFIG_DIR}/config.json"

  log "Using temporary Docker config: ${DOCKER_CONFIG_DIR}"

  log "Building and pushing ${IMAGE_TAG}"
  docker --config "$DOCKER_CONFIG_PATH" build -t "$IMAGE_TAG" "$PROJECT_ROOT"
  docker --config "$DOCKER_CONFIG_PATH" push "$IMAGE_TAG"
}

restart_ecs() {
  aws ecs update-service \
    --cluster "${APP_NAME}-cluster" \
    --service "${APP_NAME}-service" \
    --force-new-deployment \
    --region "$REGION" \
    --output text \
    --query 'service.serviceName'
}

stack_output() {
  local output_key="$1"
  aws cloudformation describe-stacks \
    --stack-name "$STACK_NAME" \
    --region "$REGION" \
    --query "Stacks[0].Outputs[?OutputKey=='${output_key}'].OutputValue" \
    --output text
}

configure_spa_fallback() {
  local distribution_id="$1"
  local site_type="$2"
  local response_file
  local config_file
  local config_cli_path
  local etag_file
  local etag
  local changed

  require_command node

  if [[ -z "${TEMP_DIR:-}" ]]; then
    TEMP_DIR="$(mktemp -d)"
  fi

  response_file="${TEMP_DIR}/${distribution_id}-response.json"
  config_file="${TEMP_DIR}/${distribution_id}-config.json"
  etag_file="${TEMP_DIR}/${distribution_id}-etag.txt"

  aws cloudfront get-distribution-config \
    --id "$distribution_id" \
    --output json \
    > "$response_file"

  changed="$(command node "$SPA_FALLBACK_SCRIPT" "$response_file" "$config_file" "$etag_file" "$site_type")"
  if [[ "$changed" != "true" ]]; then
    log "CloudFront SPA fallback is already configured"
    return
  fi

  etag="$(<"$etag_file")"
  config_cli_path="$config_file"
  if command -v cygpath >/dev/null 2>&1; then
    config_cli_path="$(cygpath -m "$config_file")"
  fi

  aws cloudfront update-distribution \
    --id "$distribution_id" \
    --if-match "$etag" \
    --distribution-config "file://${config_cli_path}" \
    --output off

  log "Configured CloudFront 403 and 404 responses for ${site_type}"
}

upload_website_route_aliases() {
  local bucket="$1"
  local website_dir="$2"
  local index_file
  local relative_path
  local route_key
  local route_count=0

  while IFS= read -r index_file; do
    relative_path="${index_file#"${website_dir}/dist/"}"
    route_key="${relative_path%/index.html}"
    if [[ "$route_key" == "404" ]]; then
      continue
    fi

    aws s3api put-object \
      --bucket "$bucket" \
      --key "$route_key" \
      --body "$index_file" \
      --content-type text/html \
      --region "$WEBSITE_REGION" \
      --output off
    aws s3api put-object \
      --bucket "$bucket" \
      --key "${route_key}/" \
      --body "$index_file" \
      --content-type text/html \
      --region "$WEBSITE_REGION" \
      --output off
    ((route_count += 1))
  done < <(find "${website_dir}/dist" -mindepth 2 -type f -name index.html)

  log "Published ${route_count} website routes at direct URL keys"
}

deploy_website() {
  local bucket
  local distribution_id
  local invalidation_id
  local file_count
  local website_dir
  website_dir="${PROJECT_ROOT}/website"
  if [[ -n "${WEBSITE_BUCKET:-}" ]]; then
    bucket="$WEBSITE_BUCKET"
  else
    bucket="$(stack_output WebsiteBucketName)"
  fi

  if [[ -n "${CLOUDFRONT_DISTRIBUTION_ID:-}" ]]; then
    distribution_id="$CLOUDFRONT_DISTRIBUTION_ID"
  else
    distribution_id="$(stack_output CloudFrontDistributionId)"
  fi

  log_section "Starting website deployment"
  log "AWS account: ${AWS_ACCOUNT_ID}"
  log "AWS caller: ${AWS_CALLER_ARN}"
  log "Infrastructure region: ${REGION}"
  log "Website region: ${WEBSITE_REGION}"
  log "Website bucket: ${bucket}"
  log "CloudFront distribution: ${distribution_id}"
  log "Project root: ${PROJECT_ROOT}"
  log "Install frontend dependencies: ${FRONTEND_INSTALL_DEPS}"

  log_section "Building the website"
  if [[ "$FRONTEND_INSTALL_DEPS" == "true" ]]; then
    log "Running npm ci in ${website_dir}"
    (cd "$website_dir" && npm ci)
  elif [[ ! -d "${website_dir}/node_modules" ]]; then
    log "node_modules not found, running npm ci in ${website_dir}"
    (cd "$website_dir" && npm ci)
  elif ! website_dependencies_ready "$website_dir"; then
    log "Existing website dependencies are incomplete, repairing them with npm install"
    (cd "$website_dir" && npm install)
  else
    log "Reusing existing website dependencies in ${website_dir}/node_modules"
  fi

  (cd "$website_dir" && npm run build)
  file_count="$(find "${website_dir}/dist" -type f | wc -l | tr -d '[:space:]')"
  log "Built website output in ${website_dir}/dist"
  log "Files ready for upload: ${file_count}"

  log_section "Syncing static files to S3"
  aws s3 sync "${website_dir}/dist" "s3://${bucket}" \
    --delete \
    --region "$WEBSITE_REGION"

  log_section "Publishing website routes"
  upload_website_route_aliases "$bucket" "$website_dir"
  log_section "Configuring website error page"
  configure_spa_fallback "$distribution_id" website

  log_section "Creating CloudFront invalidation"
  invalidation_id="$(aws cloudfront create-invalidation \
    --distribution-id "$distribution_id" \
    --paths "/*" \
    --query 'Invalidation.Id' \
    --output text)"

  log "CloudFront invalidation created: ${invalidation_id}"
  log_section "Website deployment completed"
  log "Website bucket: s3://${bucket}"
  log "CloudFront distribution: ${distribution_id}"
  log "CloudFront invalidation: ${invalidation_id}"
  log "Website URL: https://${WEBSITE_DOMAIN}"
  print_completion_logo
}

deploy_web_app() {
  local bucket
  local distribution_id
  local invalidation_id
  local file_count
  local web_app_dir
  web_app_dir="${PROJECT_ROOT}/web-app"

  [[ -n "${WEB_APP_BUCKET:-}" ]] || fail "WEB_APP_BUCKET is required for web app deployment"
  [[ -n "${WEB_APP_CLOUDFRONT_DISTRIBUTION_ID:-}" ]] || fail "WEB_APP_CLOUDFRONT_DISTRIBUTION_ID is required for web app deployment"
  bucket="$WEB_APP_BUCKET"
  distribution_id="$WEB_APP_CLOUDFRONT_DISTRIBUTION_ID"

  log_section "Starting web app deployment"
  log "AWS account: ${AWS_ACCOUNT_ID}"
  log "AWS caller: ${AWS_CALLER_ARN}"
  log "Infrastructure region: ${REGION}"
  log "Web app region: ${WEB_APP_REGION}"
  log "Web app bucket: ${bucket}"
  log "CloudFront distribution: ${distribution_id}"
  log "Project root: ${PROJECT_ROOT}"
  log "Install frontend dependencies: ${FRONTEND_INSTALL_DEPS}"

  log_section "Building the web app"
  if [[ "$FRONTEND_INSTALL_DEPS" == "true" ]]; then
    log "Running npm ci in ${web_app_dir}"
    (cd "$web_app_dir" && npm ci)
  elif [[ ! -d "${web_app_dir}/node_modules" ]]; then
    log "node_modules not found, running npm ci in ${web_app_dir}"
    (cd "$web_app_dir" && npm ci)
  elif ! website_dependencies_ready "$web_app_dir"; then
    log "Existing web app dependencies are incomplete, repairing them with npm install"
    (cd "$web_app_dir" && npm install)
  else
    log "Reusing existing web app dependencies in ${web_app_dir}/node_modules"
  fi

  (cd "$web_app_dir" && npm run build)
  file_count="$(find "${web_app_dir}/dist" -type f | wc -l | tr -d '[:space:]')"
  log "Built web app output in ${web_app_dir}/dist"
  log "Files ready for upload: ${file_count}"

  log_section "Syncing web app static files to S3"
  aws s3 sync "${web_app_dir}/dist" "s3://${bucket}" \
    --delete \
    --region "$WEB_APP_REGION"

  log_section "Configuring web app SPA route fallback"
  configure_spa_fallback "$distribution_id" web-app

  log_section "Creating web app CloudFront invalidation"
  invalidation_id="$(aws cloudfront create-invalidation \
    --distribution-id "$distribution_id" \
    --paths "/*" \
    --query 'Invalidation.Id' \
    --output text)"

  log "CloudFront invalidation created: ${invalidation_id}"
  log_section "Web app deployment completed"
  log "Web app bucket: s3://${bucket}"
  log "CloudFront distribution: ${distribution_id}"
  log "CloudFront invalidation: ${invalidation_id}"
  log "Web app URL: https://${WEB_APP_DOMAIN}"
  print_completion_logo
}

print_outputs() {
  aws cloudformation describe-stacks \
    --stack-name "$STACK_NAME" \
    --region "$REGION" \
    --query "Stacks[0].Outputs" \
    --output table
}

deploy_backend() {
  bootstrap_stack
  populate_audit_signing_secret
  push_image
  deploy_stack true
  restart_ecs
}

case "${1:-}" in
  --image)
    stack_exists || fail "Create the stack first with --full"
    push_image
    restart_ecs
    ;;
  --backend)
    deploy_backend
    print_outputs
    ;;
  --website)
    if stack_exists; then
      deploy_stack true
    else
      log "CloudFormation stack ${STACK_NAME} not found in ${REGION}; using direct website deployment settings"
    fi
    deploy_website
    ;;
  --web-app)
    deploy_web_app
    ;;
  --full)
    deploy_backend
    deploy_website
    deploy_web_app
    print_outputs
    ;;
  "")
    stack_exists || fail "First deployment must use --full"
    populate_audit_signing_secret
    deploy_stack true
    print_outputs
    ;;
  *)
    fail "Usage: $0 [--image | --backend | --website | --web-app | --full]"
    ;;
esac
