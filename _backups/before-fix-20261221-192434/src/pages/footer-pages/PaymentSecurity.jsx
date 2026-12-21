import ContentPage from "./ContentPage"

export default function PaymentSecurity() {
  return (
    <ContentPage
      title="Payment Security"
      subtitle="Your payment safety and transaction information at LAKHNAVI LIBAAS."
      sections={[
        [
          "Secure Transactions",
          "Please complete payments only through the payment options displayed on our official website during checkout. Never share your card PIN, CVV, OTP or banking password with anyone."
        ],
        [
          "Payment Confirmation",
          "An order is considered successfully placed after the website confirms the order and displays the relevant confirmation details. Keep your order information for future reference."
        ],
        [
          "Failed or Pending Payments",
          "If an amount is debited but your order is not confirmed, please contact our support team with the transaction reference and order details. Do not share confidential banking credentials."
        ],
        [
          "Refunds",
          "Eligible refunds are processed according to our published Return and Refund Policy and the payment provider's processing timelines."
        ],
        [
          "Need Help?",
          "For payment-related assistance, contact support@lakhnavilibaas.com or call +91 92178 73328."
        ]
      ]}
    />
  )
}
