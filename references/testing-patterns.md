# Testing Patterns (JavaScript and TypeScript)

Examples use Jest-style syntax; Vitest is nearly identical (`vi` instead of `jest`).

## Structure

One behavior per test: arrange, act, assert. The name states the condition and the result.

```ts
describe('applyDiscount', () => {
  it('rejects a discount above 100 percent', () => {
    expect(() => applyDiscount(50, 120)).toThrow(RangeError);
  });

  it.each([
    [100, 0, 100],
    [100, 25, 75],
    [100, 100, 0],
  ])('applies the percentage: %d with %d%% gives %d', (price, percent, expected) => {
    expect(applyDiscount(price, percent)).toBe(expected);
  });
});
```

## Choosing a test double

Prefer the real thing, then a fake, then a stub, then a mock. Replace only what is slow, nondeterministic or external: network, clock, randomness, payment and mail providers.

```ts
jest.useFakeTimers().setSystemTime(new Date('2026-01-15T00:00:00Z'));
const mailer = { send: jest.fn().mockResolvedValue(undefined) };
await registerUser({ email: 'a@example.com' }, { mailer });
expect(mailer.send).toHaveBeenCalledTimes(1);
```

Restore timers and mocks in `afterEach`.

## React components (Testing Library)

Query as a user would: `getByRole`, then `getByLabelText`, then text; `getByTestId` last.

```tsx
it('shows an error when the email is missing', async () => {
  const user = userEvent.setup();
  render(<SignupForm onSubmit={jest.fn()} />);
  await user.click(screen.getByRole('button', { name: /sign up/i }));
  expect(await screen.findByRole('alert')).toHaveTextContent(/email is required/i);
});
```

## HTTP API (Supertest)

```ts
it("does not let a user read another user's order", async () => {
  const res = await request(app)
    .get(`/orders/${orderOfB.id}`)
    .set('Authorization', `Bearer ${tokenA}`);
  expect(res.status).toBe(404);
});
```

Use a real test database, and isolate each test with a transaction rollback or truncation.

## End to end (Playwright)

```ts
test('buys a product', async ({ page }) => {
  await page.goto('/products/1');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('status')).toHaveText('1 item in cart');
});
```

Rely on web-first assertions, never on `waitForTimeout`. Keep these tests for the few flows whose failure costs the most.

## Flaky tests

Find the cause: shared state, test order, real time, unawaited promises or a race in the product itself. A retry hides the cause; if a test must be quarantined, give it an owner and a date.

## Anti-patterns

| Anti-pattern                                       | Instead                                |
| -------------------------------------------------- | -------------------------------------- |
| Asserting on private methods or call order         | Assert on the observable result        |
| Snapshots of whole pages                           | Assert on the few values that matter   |
| Mocking the unit under test                        | Replace only its external dependencies |
| Copying the implementation into the expected value | Write the literal expected value       |
| A test that never failed                           | See it fail once before trusting it    |

## Sources

- Testing Library, query priority: https://testing-library.com/docs/queries/about/#priority
- Playwright, best practices: https://playwright.dev/docs/best-practices
