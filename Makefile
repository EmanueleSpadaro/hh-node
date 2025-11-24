publish:
	docker buildx build \
	  --platform linux/amd64,linux/arm64 \
	  -t tabasco7050/hh-node:latest \
	  --push .
