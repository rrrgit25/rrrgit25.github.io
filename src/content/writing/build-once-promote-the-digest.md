---
title: Build once, then promote the digest
summary: If you rebuild an image for each environment, production runs something you never tested. Pinning one digest fixes that.
published: 2026-12-31
topic: Delivery
project: devopspro
---

A common pipeline builds an image for staging, tests it, then builds again for production. Both builds use the same commit, so they should be the same. Often they are not: a base image has moved, or a loosely pinned dependency has a new version.

The fix is to build once and move that exact image from one environment to the next.

## A tag is a label, a digest is the content

A tag such as `1.4.0` is a name that can be pointed at a different image later. A digest such as `sha256:9065…` is computed from the image itself. If the content changes, so does the digest.

So a person reads the tag, and the cluster should run the digest. In DevOpsPro each environment has a values file that records both:

```yaml
environment: dev
image:
  tag: 'sha-eec42fb442d6dde45a09a03a606fa1c36e602f0b'
  digest: 'sha256:90655fcff71a19689ff97643b4f6f2d605ea481496283d88faf8f52a2224faf0'
```

## Releasing means adding a name

When a version tag is pushed, the release workflow does not build anything. It finds the image that the main branch already produced, checks its signature, and gives it a second name:

```bash
SRC="${IMAGE}:sha-${GITHUB_SHA}"

cosign verify "$SRC" \
  --certificate-identity-regexp "^https://github.com/${GITHUB_REPOSITORY}/" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com

docker buildx imagetools create -t "${IMAGE}:${VERSION}" "$SRC"
```

The signature check matters. It shows the image was signed by a workflow in this repository, not merely that someone managed to push it to the registry.

## Deploying means changing one line in Git

A short script writes the new digest into the environment's file and commits it. Argo CD watches the repository and brings the cluster into line. The script first refuses anything that is not a digest:

```bash
[[ "$digest" =~ ^sha256:[0-9a-f]{64}$ ]] || { echo "::error::bad digest '$digest'"; exit 1; }
```

Staging gets the digest first. The production job then waits for a person to approve it, and pins the same value.

## What you get

- **An honest test.** The image checked in staging is the image that runs in production.
- **A simple rollback.** Revert the commit that changed the digest, and Argo CD restores the previous one.
- **A history.** `git log deploy/environments/prod` lists every production deployment.

## If you want to start small

You do not need Argo CD or signing to benefit. Start by capturing the digest when you push, and use `image@sha256:…` in your deployment instead of a tag. The rest can follow.
