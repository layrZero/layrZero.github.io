---
title: "Trading API latency and round-trip time in IMC"
description: "Read the IMC Order Latency Monitor, compare client and server timings, and check order status after a slow response using a worked example."
sidebar_label: Latency
---

# How to read trading API latency in IMC

A trading system needs timely responses so it can tell whether an instruction is still relevant and whether a previous request is unresolved. A delayed acknowledgement can leave a client waiting even after the broker has accepted an order. Before retrying, check the original order.

## What is latency?

Latency measures elapsed time between two events. To interpret a number, first identify where the clock started and stopped. A phone receiving an alert, IMC handling a request and a broker reporting a fill are three different measurements.

In an authorised IMC session, open the **Order Latency Monitor** at `/logs/latency`. Select a recent row to inspect its breakdown. Compare rows for the same broker, request type and operating mode.

| Displayed measurement | What the IMC timer covers |
| --- | --- |
| Broker API Call (`rtt_ms`) | The time spent inside the API handler. This can include application work and calls to a broker. |
| Platform Processing (`overhead_ms`) | The time the monitoring wrapper spends reading the request and extracting the response. |
| Total Latency (`total_latency_ms`) | The sum of the two measured intervals. The total excludes the trip between your client and IMC. |

The dashboard also labels the total as **Total Confirmation Time**. Treat this value as a server measurement. A successful response alone does not establish that an exchange filled the order.

## A worked example

Suppose a test client measures 240 ms from sending a request to receiving a response. These numbers are illustrative.

| Interval | Time |
| --- | ---: |
| Read request | 3 ms |
| Run API handler | 150 ms |
| Extract response | 2 ms |
| IMC total | 155 ms |
| Client elapsed time | 240 ms |

The 85 ms difference can include client work, network transit, proxy delays and server work outside the timer. Dividing the handler's 150 ms by two would give 75 ms, but you cannot infer the outbound network delay from this trace. The handler may spend time processing the request and the return path can differ.

## What affects latency?

- **A slow client with a stable IMC total.** Compare the client connection, any intermediary service and the time spent waiting before the request left the client.
- **A larger handler interval.** Compare similar requests and their responses. The measurement alone cannot separate broker processing, network transit and application work.
- **A larger processing interval.** Check the size and format of the request and response. Use [API Analyzer](./api-analyzer.md) to inspect the request without sharing credentials.
- **A missing row.** Check the source log and the selected time window. A missing entry alone cannot tell you whether an order reached the broker.

## How to investigate a timeout

1. Record the request time, timezone, operation and response status. Keep any order identifier private.
2. If an order ID is available, follow the [order status guide](./api-documentation/v1/orders-api/orderstatus.md). Otherwise check the broker's order and trade history for the original instruction.
3. Resolve pending or partial execution before considering a repeat request. Keep simulated tests separate from live broker results.

When comparing two setups, collect several observations for the same operation. Record both the median and the slowest requests alongside errors. Use existing traces or an offline fixture for the comparison. There is no need to send a live order to test a timer.

For the next step, review [how IMC handles order execution](https://imc.layr0.org/order-execution-api) or [choose a broker setup guide](https://imc.layr0.org/brokers).
