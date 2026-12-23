# Order Receipt Calculator

A small Node.js command-line tool that calculates order totals, including shipping, and prints a receipt line for each customer.

## Run

```bash
node main.js
```

No dependencies are required.

## Structure

| File | Purpose |
|---|---|
| `main.js` | Prints a receipt for each order |
| `pricing.js` | Calculates the order total |
| `orders.js` | Sample order data |

## Debugging

Open the project in VS Code and press `F5`. The debug configuration is in `.vscode/launch.json`.

## Known issue

Totals are wrong when `shipping` is stored as text. For example, user 42 is charged $405 instead of $45.
