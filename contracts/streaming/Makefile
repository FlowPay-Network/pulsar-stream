.PHONY: build clean test

# Build the contract to Wasm
build:
	cargo build --target wasm32-unknown-unknown --release
	@echo "Contract built to target/wasm32-unknown-unknown/release/streaming.wasm"

# Clean build artifacts
clean:
	cargo clean

# Run tests
test:
	cargo test

# Optimize Wasm using soroban-cli
optimize: build
	soroban contract optimize --wasm target/wasm32-unknown-unknown/release/streaming.wasm

# Deploy contract (requires network and arguments)
deploy:
	@echo "Usage: make deploy NETWORK=<network> WASM=<path-to-wasm>"
	@echo "Example: make deploy NETWORK=standalone WASM=target/wasm32-unknown-unknown/release/streaming.wasm"

# Install dependencies
deps:
	rustup target add wasm32-unknown-unknown
	cargo install soroban-cli
