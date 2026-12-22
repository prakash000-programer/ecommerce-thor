export function createPayment(_request, response) {
  response.status(501).json({ message: "Payment processing is not configured yet" });
}
