# Stats API

Small Node.js API that calculates the mean and population standard deviation.

## How to run locally

```bash
npm install
npm start
```

The server starts on port 3000 by default. You can change it with:

```bash
PORT=8080 npm start
```

## How to run with Docker

```bash
bash run.sh
```

Or with a different port:

```bash
PORT=8080 bash run.sh
```

## Endpoints

Both endpoints take a JSON array of numbers in the request body.  
Results are rounded to 3 decimal places.

### POST /mean

```bash
curl -X POST http://localhost:3000/mean -H "Content-Type: application/json" -d "[1, 2, 3, 4, 5]"
# 3

curl -X POST http://localhost:3000/mean -H "Content-Type: application/json" -d "[1, 2]"
# 1.5
```

### POST /stddev

Uses population standard deviation (divides by N, not N-1).

```bash
curl -X POST http://localhost:3000/stddev -H "Content-Type: application/json" -d "[1, 2, 3, 4, 5]"
# 1.414

curl -X POST http://localhost:3000/stddev -H "Content-Type: application/json" -d "[2, 4, 4, 4, 5, 5, 7, 9]"
# 2
```

### Errors

Returns 400 for bad input:

```bash
curl -X POST http://localhost:3000/mean -H "Content-Type: application/json" -d "[]"
# Error: array must not be empty.

curl -X POST http://localhost:3000/mean -H "Content-Type: application/json" -d '{"a":1}'
# Error: body must be a JSON array of numbers.
```