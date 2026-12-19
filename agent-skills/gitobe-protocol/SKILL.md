---
name: gitobe-protocol
description: Classify recorded traffic (HTTP, GraphQL, gRPC-Web, Protobuf, JSON-RPC, SSE, WebSocket, binary) and document how each protocol's messages are laid out, using only the capture Gitobe already stored. Local analysis, no network.
---

# Gitobe protocol analysis

Use after the capture step, on `capture/api.json` and the WebSocket frames Gitobe recorded.

1. Run the analyzer (`server/protocol.mjs`, called automatically after capture). Outputs: `backend/PROTOCOLS.md` and `backend/protocols.json`.
2. Read the summary: which protocols appear, how many exchanges each.
3. For GraphQL: list operations and their kinds. For gRPC-Web/Protobuf: use the decoded field shape (`1:varint,2:string,3:{...}`); without a .proto only field numbers and wire types are known, never names.
4. For binary bodies: check the magic bytes and entropy. High entropy with no magic means compressed or encrypted: report it, do not guess.
5. For WebSocket: note the flavour (Socket.IO, STOMP, GraphQL-WS, JSON-RPC, binary) and the message-type sequence; draw the state machine from it.
6. Write findings with evidence (request key, bytes, field shape). Say what was not observed.

Limits: shapes come only from recorded samples. Nothing is sent to any server and no tool is installed. For manual packet work (Wireshark, tshark, Scapy) follow the reviewed `protocol-reverse-engineering` skill, and only on traffic you are authorized to analyze.
