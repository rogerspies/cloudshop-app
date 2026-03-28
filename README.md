# CloudShop App

Multicloud demo application deployed on AWS EKS and Azure AKS, balanced by Azure Traffic Manager.

## Architecture

- **AWS EKS** — us-east-2 (Ohio)
- **Azure AKS** — northeurope (Ireland)
- **Azure Traffic Manager** — performance routing by latency

## Response
```json
{
  "message": "Hello from CloudShop!",
  "cloud": "AWS | Azure",
  "region": "us-east-2 | northeurope",
  "pod": "pod-name",
  "timestamp": "2026-03-28T..."
}
```

## Kubernetes manifests

- `k8s/aws-deployment.yaml` — Deployment + LoadBalancer for EKS
- `k8s/azure-deployment.yaml` — Deployment + LoadBalancer for AKS

## Traffic Manager

DNS: `cloudshop-tm.trafficmanager.net`

Routing: Performance (latency-based)
- Brazil → AWS EKS
- Europe → Azure AKS

## Disaster Recovery test
```bash
# Simulate AWS failure — all traffic goes to Azure
kubectl scale deployment cloudshop-app --replicas=0  # on EKS context

# Restore
kubectl scale deployment cloudshop-app --replicas=2
```

## Docker image

`rogerspies/cloudshop-app:1.0`
